#!/usr/bin/env python3
"""BUGWORLD raw template beats 000-199 (28 December 2026).

Douglas Westbury's recipe: raw beat only -- kick, snare/clap, hard hi-hat
and deep bass/sub. NO keyboard, synthesiser or melodic notes on top:
nothing hard-coded for him to fight when he puts his own material over
the top. Each beat is a template to adapt, slow down or speed up.

Beat 000 is the approved prototype (formerly prototype-002, 92 BPM,
A minor); this script regenerates it identically in recipe and builds
001-199 in the same way across ten styles. Wholly original synthesis:
no samples, nothing copied from any group or recording.

Usage: make_200_raw_beats.py [START END] [--jobs N]
Writes beat-NNN/NNN.wav, beat-NNN/NNN.mp3, beat-NNN/NNN.mid and
index-part-START-END.json beside this script. Run
make_aup3_projects.py afterwards for the Audacity projects, then
build_index.py for index.md/csv/json and README.md.

Bugs are free !!!
"""
import csv, hashlib, json, os, struct, subprocess, sys
from multiprocessing import Pool
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
PPQ = 480
STEP_TICKS = PPQ // 4
HERE = os.path.dirname(os.path.abspath(__file__))

# style: tempo range, swing, kick/snare step pools, hat density, bass feel
STYLES = [
    # name, bpm lo, bpm hi, swing, snare steps, hat steps pattern, kick pools
    ("boom-bap",       86, 96,  0.18, (4, 12), "16",  [[0,7,10],[0,6,10],[0,7,10],[0,6,8,11]]),
    ("trap half-time", 132, 148, 0.04, (8,),    "16r", [[0,6,10],[0,3,10],[0,6,11],[0,6,10,14]]),
    ("lo-fi swing",    72, 84,  0.24, (4, 12), "8g",  [[0,7,10],[0,10],[0,6,10],[0,7,11]]),
    ("funk",           96, 112, 0.10, (4, 12), "16g", [[0,3,6,10],[0,6,8,11],[0,3,10],[0,6,10,13]]),
    ("dancehall",      96, 106, 0.06, (4, 12), "16",  [[0,6,8],[0,3,8,11],[0,6,8],[0,8,11]]),
    ("afrobeat",       100, 116, 0.08, (4, 12), "16g", [[0,6,8,11],[0,3,8],[0,6,10],[0,8,11,14]]),
    ("drill",          138, 146, 0.03, (8,),    "16r", [[0,6,10],[0,3,6,11],[0,10],[0,6,11,14]]),
    ("jazz swing",     104, 132, 0.30, (4, 12), "8s",  [[0,10],[0,7],[0,10],[0,6,11]]),
    ("house",          120, 128, 0.02, (4, 12), "off", [[0,4,8,12]]*4),
    ("dub one-drop",   66, 78,  0.12, (8,),    "8g",  [[8],[8,14],[8],[6,8]]),
]
KEYS = [("A minor",33),("C minor",36),("D minor",38),("E minor",28),
        ("F minor",29),("G minor",31),("B minor",35),("C# minor",37),
        ("D# minor",39),("F# minor",30),("G# minor",32),("A# minor",34)]
# 4-bar root progressions, semitone offsets from the key root
PROGRESSIONS = [[0,0,-4,-2],[0,-2,-4,-2],[0,0,3,-2],[0,-4,3,-2],
                [0,0,-2,-4],[0,3,-2,-4],[0,0,5,3],[0,-2,0,-4]]
# bass rhythms: (step, length_steps, semitone offset from bar root)
BASS_POOLS = [
    [[(0,7,0),(10,5,0)],[(0,6,0),(10,3,3),(13,3,0)],[(0,7,0),(10,5,7)],[(0,6,0),(8,3,3),(11,4,10)]],
    [[(0,10,0),(11,4,0)],[(0,8,0),(8,3,0),(12,3,3)],[(0,10,0),(12,3,7)],[(0,6,0),(6,3,10),(11,4,0)]],
    [[(0,5,0),(6,3,0),(10,5,0)],[(0,5,0),(8,3,12),(11,4,0)],[(0,7,0),(10,3,3),(13,2,0)],[(0,4,0),(6,3,7),(10,5,0)]],
    [[(0,3,0),(3,2,0),(6,3,12),(10,4,0)],[(0,3,0),(8,3,0),(11,2,3),(13,2,0)],[(0,6,0),(8,2,7),(11,3,0)],[(0,3,0),(6,2,10),(8,3,0),(12,3,12)]],
]

def spec(i):
    """Deterministic musical spec for beat i (0 = approved prototype)."""
    if i == 0:
        return dict(number=0, style="boom-bap", bpm=92.0, key="A minor",
                    root_midi=33, bars=12, swing=0.18, seed=20261228001,
                    progression=[0,0,-4,-5], bass_pool=0, variant=0)
    rng = np.random.default_rng(20261228000 + i * 7919)
    style = STYLES[(i - 1 + (3 if i >= 100 else 0)) % 10]  # 100-199: fresh rotation
    name, lo, hi, swing, snare, hats, kicks = style
    bpm = round(float(rng.uniform(lo, hi)), 1)
    key, root = KEYS[int(rng.integers(0, len(KEYS)))]
    bar_dur = 240.0 / bpm
    bars = int(max(8, min(20, round(32.0 / bar_dur))))
    if bars % 2: bars += 1
    return dict(number=i, style=name, bpm=bpm, key=key, root_midi=root,
                bars=bars, swing=float(swing + rng.uniform(-0.02, 0.02)),
                seed=int(20261228000 + i * 7919),
                progression=PROGRESSIONS[int(rng.integers(0, len(PROGRESSIONS)))],
                bass_pool=int(rng.integers(0, len(BASS_POOLS))),
                variant=int(rng.integers(0, 4)),
                kick_shift=int(rng.integers(0, 4)))

class Render:
    def __init__(self, sp):
        self.sp = sp
        self.rng = np.random.default_rng(sp["seed"])
        self.beat = 60.0 / sp["bpm"]; self.bar = 4 * self.beat
        self.step = self.bar / 16.0
        self.dur = sp["bars"] * self.bar
        self.n = int(round(self.dur * SR))
        self.mix = np.zeros((self.n, 2), dtype=np.float64)
        self.midi = {"drums": [], "bass": []}
        v = sp["variant"]
        self.kick_f0 = 42 + 3 * v; self.kick_drop = 105 + 18 * v
        self.hat_hp = 6800 + 500 * v; self.sub_gain = 0.38 + 0.03 * v
        if sp["number"] == 0:  # exact approved prototype-002 voicing
            self.kick_f0, self.kick_drop = 46, 120
            self.hat_hp, self.sub_gain = 7200, 0.40

    def add(self, sig, start, gain=1.0, pan=0.0):
        i0 = int(round(start * SR))
        if i0 >= self.n: return
        seg = sig[:self.n - i0] * gain
        l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
        self.mix[i0:i0+len(seg), 0] += seg * l
        self.mix[i0:i0+len(seg), 1] += seg * r

    def env(self, n, attack, tau):
        t = np.arange(n) / SR; e = np.exp(-t / tau)
        a = int(attack * SR)
        if a > 0: e[:a] *= np.linspace(0, 1, a)
        return e

    def hp(self, x, fc):
        return sosfilt(butter(2, fc, btype="highpass", fs=SR, output="sos"), x)

    def bp(self, x, lo, hi):
        return sosfilt(butter(2, [lo, hi], btype="bandpass", fs=SR, output="sos"), x)

    def kick(self):
        n = int(0.42 * SR); t = np.arange(n) / SR
        freq = self.kick_f0 + self.kick_drop * np.exp(-t / 0.028)
        body = np.sin(2*np.pi*np.cumsum(freq)/SR) * self.env(n, 0.001, 0.11)
        click = self.hp(self.rng.standard_normal(n), 2500) * self.env(n, 0.0005, 0.004) * 0.55
        return body + click

    def sub(self, freq, dur):
        n = int(dur * SR); t = np.arange(n) / SR
        e = np.ones(n); a = int(0.008 * SR); e[:a] = np.linspace(0, 1, a)
        rel = int(min(0.09, dur * 0.4) * SR)
        e[-rel:] *= np.linspace(1, 0, rel) ** 1.5
        return (np.sin(2*np.pi*freq*t) + 0.16*np.sin(4*np.pi*freq*t)) * e

    def snare(self):
        n = int(0.24 * SR); t = np.arange(n) / SR
        noise = self.bp(self.rng.standard_normal(n), 1400, 7500) * self.env(n, 0.001, 0.055)
        body = np.sin(2*np.pi*192*t) * self.env(n, 0.001, 0.035) * 0.7
        clap = np.zeros(n)
        burst = self.bp(self.rng.standard_normal(int(0.03*SR)), 1000, 4500)
        for off in (0.0, 0.011, 0.022):
            i = int(off * SR)
            clap[i:i+len(burst)] += burst * self.env(len(burst), 0.0005, 0.008)
        tail = self.bp(self.rng.standard_normal(n), 1000, 4500) * self.env(n, 0.001, 0.09) * 0.35
        return noise * 1.15 + body + (clap + tail) * 0.55

    def hat(self, open_hat=False):
        dur = 0.42 if open_hat else 0.055
        n = int(dur * SR); t = np.arange(n) / SR
        sig = np.zeros(n)
        for f in (8120, 10850, 13900, 17100, 20300):
            sig += np.sign(np.sin(2*np.pi*f*t)) * 0.14
        sig += self.rng.standard_normal(n) * 0.85
        sig = self.hp(sig, self.hat_hp)
        return sig * self.env(n, 0.0004, 0.11 if open_hat else 0.013)

    def run(self):
        sp = self.sp
        style = next(s for s in STYLES if s[0] == sp["style"])
        _, _, _, _, snare_steps, hat_mode, kick_pools = style
        KICK, SNARE, HAT_C, HAT_O = self.kick(), self.snare(), self.hat(), self.hat(True)
        bass_pool = BASS_POOLS[sp["bass_pool"]]
        for bar in range(sp["bars"]):
            cyc = bar % 4
            kicks = kick_pools[(cyc + sp.get("kick_shift", 0)) % 4]
            root_midi = sp["root_midi"] + sp["progression"][cyc]
            root_freq = 440.0 * 2 ** ((root_midi - 69) / 12)
            if sp["number"] == 0:
                root_freq = [55.00, 55.00, 43.65, 41.20][cyc]
            for step in range(16):
                t = bar*self.bar + step*self.step + (sp["swing"]*self.step if step % 2 else 0.0)
                tick = (bar*16 + step) * STEP_TICKS
                # hi-hats by style density; hard accents, ghosts, rolls
                roll = hat_mode in ("16","16r","16g") and step == 14 and cyc in (1, 3)
                if roll:
                    for k in range(4):
                        self.add(HAT_C, t + k*self.step/2, gain=0.30+0.13*k, pan=0.12)
                        self.midi["drums"].append((tick + k*STEP_TICKS//2, STEP_TICKS//2, 42, 70+14*k))
                elif hat_mode in ("16","16r","16g") and step == 15 and cyc in (1, 3):
                    pass
                elif hat_mode == "off":  # house: open hat on offbeats, closed 16ths light
                    if step % 4 == 2:
                        self.add(HAT_O, t, gain=0.46, pan=0.12)
                        self.midi["drums"].append((tick, STEP_TICKS*2, 46, 96))
                    else:
                        self.add(HAT_C, t, gain=0.20, pan=0.12)
                        self.midi["drums"].append((tick, STEP_TICKS//2, 42, 64))
                elif hat_mode in ("8g", "8s") and step % 2 == 1 and not (hat_mode == "8g" and step in (7, 15)):
                    pass  # eighth-note hats (jazz ride feel / lo-fi / dub space)
                elif step == 15 and cyc == 0 and hat_mode in ("16", "16r", "16g"):
                    self.add(HAT_O, t, gain=0.50, pan=0.12)
                    self.midi["drums"].append((tick, STEP_TICKS*2, 46, 92))
                else:
                    accent = 1.0 if step % 4 == 0 else (0.62 if step % 2 == 0 else 0.42)
                    if hat_mode == "8s": accent = 1.0 if step % 4 == 0 else 0.55
                    self.add(HAT_C, t, gain=0.52*accent, pan=0.12)
                    self.midi["drums"].append((tick, STEP_TICKS//2, 42, int(58+52*accent)))
                if step in kicks:
                    self.add(KICK, t, gain=0.98)
                    self.midi["drums"].append((tick, STEP_TICKS, 36, 118))
                if step in snare_steps:
                    self.add(SNARE, t, gain=0.95, pan=-0.05)
                    self.midi["drums"].append((tick, STEP_TICKS, 38, 112))
            for step, length, semis in bass_pool[cyc]:
                t = bar*self.bar + step*self.step + (sp["swing"]*self.step if step % 2 else 0.0)
                freq = root_freq * 2 ** (semis / 12)
                self.add(self.sub(freq, length*self.step*0.96), t, gain=self.sub_gain)
                self.midi["bass"].append(((bar*16+step)*STEP_TICKS, length*STEP_TICKS,
                                           root_midi + semis, 108))
        self.mix = np.tanh(self.mix * 0.92) / np.tanh(0.92)
        self.mix *= (10 ** (-2.6/20)) / np.max(np.abs(self.mix))
        return self

def vlq(n):
    out = [n & 0x7F]; n >>= 7
    while n:
        out.append(0x80 | (n & 0x7F)); n >>= 7
    return bytes(reversed(out))

def track(b): return b"MTrk" + struct.pack(">I", len(b)) + b

def note_track(events, channel, name):
    msgs = []
    for tick, dur, note, vel in events:
        msgs.append((tick, bytes([0x90 | channel, note, vel])))
        msgs.append((tick + dur, bytes([0x80 | channel, note, 0])))
    msgs.sort(key=lambda m: (m[0], m[1][0] & 0xF0))
    out = vlq(0) + b"\xFF\x03" + vlq(len(name)) + name.encode()
    last = 0
    for tick, msg in msgs:
        out += vlq(tick - last) + msg; last = tick
    return track(out + vlq(0) + b"\xFF\x2F\x00")

def write_midi(path, sp, midi):
    tempo = int(60_000_000 / sp["bpm"])
    name = f"beat{sp['number']:03d}".encode()
    conductor = track(vlq(0) + b"\xFF\x03" + vlq(len(name)) + name
                      + vlq(0) + b"\xFF\x51\x03" + tempo.to_bytes(3, "big")
                      + vlq(0) + b"\xFF\x58\x04\x04\x02\x18\x08"
                      + vlq(0) + b"\xFF\x2F\x00")
    data = (b"MThd" + struct.pack(">IHHH", 6, 1, 3, PPQ) + conductor
            + note_track(midi["drums"], 9, "drums")
            + note_track(midi["bass"], 0, "sub bass"))
    open(path, "wb").write(data)

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""): h.update(chunk)
    return h.hexdigest()

def build(i):
    sp = spec(i); r = Render(sp).run()
    folder = os.path.join(HERE, f"beat-{i:03d}")
    os.makedirs(folder, exist_ok=True)
    base = os.path.join(folder, f"{i:03d}")
    pcm = (np.clip(r.mix, -1, 1) * 32767).astype("<i2")
    with open(base + ".wav", "wb") as f:
        data = pcm.tobytes()
        f.write(b"RIFF" + struct.pack("<I", 36+len(data)) + b"WAVEfmt "
                + struct.pack("<IHHIIHH", 16, 1, 2, SR, SR*4, 4, 16)
                + b"data" + struct.pack("<I", len(data)) + data)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", base + ".wav",
                    "-codec:a", "libmp3lame", "-b:a", "192k", base + ".mp3"], check=True)
    write_midi(base + ".mid", sp, r.midi)
    row = dict(number=i, name=f"{i:03d}", style=sp["style"], bpm=sp["bpm"],
               key=sp["key"], bars=sp["bars"], swing=round(sp["swing"], 3),
               duration_s=round(r.dur, 3), seed=sp["seed"],
               drum_notes=len(r.midi["drums"]), bass_notes=len(r.midi["bass"]))
    for ext in ("wav", "mp3", "mid"):
        p = base + "." + ext
        row[f"{ext}_bytes"] = os.path.getsize(p)
        row[f"sha256_{ext}"] = sha256(p)
        row[f"{ext}_path"] = f"beat-{i:03d}/{i:03d}.{ext}"
    print(i, sp["style"], sp["bpm"], sp["key"], f"{r.dur:.1f}s", flush=True)
    return row

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    jobs = 4
    for a in sys.argv[1:]:
        if a.startswith("--jobs="): jobs = int(a.split("=")[1])
    start, end = (int(args[0]), int(args[1])) if len(args) == 2 else (0, 200)
    if jobs > 1 and end - start > 1:
        with Pool(jobs) as pool: rows = pool.map(build, range(start, end))
    else:
        rows = [build(i) for i in range(start, end)]
    out = os.path.join(HERE, f"index-part-{start:03d}-{end-1:03d}.json")
    json.dump(rows, open(out, "w"), indent=1)
    print("wrote", out, len(rows), "beats")

if __name__ == "__main__":
    main()

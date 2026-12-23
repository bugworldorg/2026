#!/usr/bin/env python3
"""
100 original BUGWORLD beats, beat-000..beat-099. No samples, no loops,
nothing taken from the NEW BEATS group or anywhere: every drum, bass and
melodic sound is synthesised here with free tools. Bugs are free !!!
Tonight's prototype beat (62.9 BPM A minor) is kept separate; these are
100 NEW beats. Seeded + hand-designed pattern families (10 styles x 10).
Usage: make_100_beats.py START END   (inclusive-exclusive, batches of ten)
"""
import sys, os, json, hashlib, subprocess, re
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 44100
OUT = os.path.dirname(os.path.abspath(__file__))

STYLES = [
    # name, bpm range, swing(16th delay frac), kick steps, snare steps, hat density
    ("boom-bap",      (80, 94),   0.16, [0, 7, 10],        [4, 12], 0.55),
    ("trap half-time",(128, 148), 0.02, [0, 6, 10],        [8],     0.95),
    ("lo-fi swing",   (66, 82),   0.22, [0, 7, 10],        [4, 12], 0.45),
    ("funk",          (96, 112),  0.08, [0, 3, 6, 10],     [4, 12], 0.8),
    ("dancehall",     (92, 104),  0.03, [0, 3, 6, 8, 11, 14], [4, 12], 0.7),
    ("afrobeat",      (100, 118), 0.05, [0, 6, 8, 14],     [4, 12], 0.85),
    ("drill",         (138, 146), 0.04, [0, 7, 10],        [8],     0.9),
    ("jazz swing",    (92, 122),  0.24, [0, 8],            [4, 12], 0.5),
    ("house",         (118, 128), 0.0,  [0, 4, 8, 12],     [4, 12], 0.75),
    ("dub one-drop",  (70, 86),   0.10, [8],               [8],     0.5),
]
KEYS = [("A", 57), ("C", 60), ("D", 62), ("E", 64), ("F", 65), ("G", 67),
        ("B", 59), ("Eb", 63), ("Bb", 58), ("F#", 66)]
MODES = [("minor", [0, 3, 7, 10]), ("dorian", [0, 3, 7, 9]),
         ("major", [0, 4, 7, 11]), ("minor", [0, 3, 7, 10])]
PROGS = [[0, 0, -4, -2], [0, -4, 3, -2], [0, 3, -2, -4], [0, -2, -4, 3],
         [0, 5, 3, -2], [0, -4, -2, 0]]
ADJ = ["Blue", "Midnight", "Wiggle", "Wobble", "Golden", "Velvet", "Dusty",
       "Electric", "Paper", "Crystal", "Moonlit", "Frosty", "Bouncy",
       "Secret", "Tiny", "Giant", "Happy", "Sleepy", "Dancing", "Silver"]
NOUN = ["Bugball", "Antennae", "Wiggle Wobble Wood", "Love Bug", "Star Sparkle",
        "Beetle", "Firefly", "Caterpillar", "Grasshopper", "Ladybird",
        "Bumblebee", "Dragonfly", "Snail Trail", "Fairy Light", "Moonbeam",
        "Toadstool", "Hollow Log", "Paper Star", "Buzz", "Boing"]

def midi_f(m): return 440.0 * 2 ** ((m - 69) / 12)

def env(n, a, d):
    t = np.arange(n) / SR
    return (1 - np.exp(-t / a)) * np.exp(-t / d)

def make_kit(rng, style_i):
    pitch = rng.uniform(0.85, 1.25); decay = rng.uniform(0.10, 0.22)
    n = int(0.45 * SR); t = np.arange(n) / SR
    f = (42 + 100 * np.exp(-t / 0.03)) * pitch
    kick = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, decay)
    kick += rng.standard_normal(n) * env(n, 0.0005, 0.004) * rng.uniform(0.1, 0.4)
    n2 = int(0.32 * SR); t2 = np.arange(n2) / SR
    lo, hi = rng.uniform(1100, 1800), rng.uniform(6000, 9000)
    snap = sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"),
                   rng.standard_normal(n2)) * env(n2, 0.001, rng.uniform(0.05, 0.11))
    body = np.sin(2 * np.pi * rng.uniform(160, 220) * t2) * env(n2, 0.001, 0.04) * 0.5
    clap = np.zeros(n2)
    for k in range(3):
        s = int(k * 0.011 * SR)
        clap[s:] += sosfilt(butter(2, [900, 4500], btype="band", fs=SR, output="sos"),
                            rng.standard_normal(n2 - s)) * env(n2 - s, 0.001, 0.09)
    snare = snap + body if style_i % 3 else clap * 0.8 + body * 0.5
    def hat(open_=False):
        nn = int((0.4 if open_ else 0.07) * SR)
        h = sosfilt(butter(2, rng.uniform(6500, 9000), btype="high", fs=SR, output="sos"),
                    rng.standard_normal(nn))
        return h * env(nn, 0.0005, 0.16 if open_ else rng.uniform(0.012, 0.03))
    nn = int(0.1 * SR)
    shaker = sosfilt(butter(2, [5500, 11500], btype="band", fs=SR, output="sos"),
                     rng.standard_normal(nn))
    shaker *= np.sin(np.pi * np.arange(nn) / nn) ** 2
    rim_n = int(0.08 * SR)
    rim = np.sin(2 * np.pi * rng.uniform(700, 1100) * np.arange(rim_n) / SR) * env(rim_n, 0.0005, 0.02)
    return kick, snare, hat(), hat(True), shaker, rim

def bass_note(freq, length, rng, slide_to=None, bright=0.35):
    n = max(64, int(length * SR)); t = np.arange(n) / SR
    if slide_to:
        fr = np.linspace(freq, slide_to, n)
        ph = 2 * np.pi * np.cumsum(fr) / SR
        sig = np.sin(ph) + bright * np.sin(2 * ph)
    else:
        sig = (np.sin(2 * np.pi * freq * t) + bright * np.sin(4 * np.pi * freq * t)
               + 0.08 * np.sin(6 * np.pi * freq * t))
    e = (1 - np.exp(-t / 0.008)) * np.exp(-t / (length * 0.6))
    tail = min(int(0.02 * SR), n // 4)
    if tail: e[-tail:] *= np.linspace(1, 0, tail)
    return sig * e

def pluck(freq, rng, kind):
    n = int(rng.uniform(0.9, 1.8) * SR); t = np.arange(n) / SR
    if kind == 0:      # pluck
        sig = np.sin(2*np.pi*freq*t) + 0.4*np.sin(4*np.pi*freq*t) + 0.12*np.sin(6.02*np.pi*freq*t)
        return sig * env(n, 0.003, rng.uniform(0.3, 0.6))
    if kind == 1:      # soft keys
        sig = np.sin(2*np.pi*freq*t) + 0.25*np.sin(4*np.pi*freq*t) + 0.05*np.sin(6*np.pi*freq*t)
        return sig * env(n, 0.01, rng.uniform(0.7, 1.1))
    # pad-ish stab
    sig = np.sin(2*np.pi*freq*t) + np.sin(2*np.pi*freq*1.003*t) + 0.3*np.sin(4*np.pi*freq*t)
    e = (1 - np.exp(-t / 0.08)) * np.exp(-t / 0.8)
    return sig * 0.6 * e

def render(i):
    rng = np.random.default_rng(20261223000 + i * 7919)
    style_i = i % 10
    name, (blo, bhi), swing, kicks0, snares0, hatdens = STYLES[style_i]
    bpm = float(rng.uniform(blo, bhi))
    key_name, root_midi = KEYS[(i // 10 + style_i) % 10] if i % 2 else KEYS[rng.integers(10)]
    mode_name, chord_ints = MODES[rng.integers(len(MODES))]
    prog = PROGS[rng.integers(len(PROGS))]
    beat_s = 60.0 / bpm; step = beat_s / 4
    bars = int(np.clip(round(32 / (4 * beat_s)), 10, 20))
    dur = bars * 4 * beat_s + 0.5
    N = int(dur * SR)
    out = np.zeros((N, 2), dtype=np.float64)
    K, S, H, HO, SH, RIM = make_kit(rng, style_i)
    bright = rng.uniform(0.15, 0.55); pluck_kind = int(rng.integers(3))
    title = f"{ADJ[i % 20]} {NOUN[(i // 20 + i) % 20]}"
    # ensure unique titles via index combo check in caller

    def add(sig, t, gain=1.0, pan=0.0):
        j = int(t * SR)
        if j >= N or gain == 0: return
        sig = sig[:N - j] * gain
        out[j:j+len(sig), 0] += sig * np.sqrt(max(0, 1 - pan))
        out[j:j+len(sig), 1] += sig * np.sqrt(max(0, 1 + pan))

    def sw(s): return swing * step if s % 2 == 1 else 0.0
    vel = lambda b: b * rng.uniform(0.88, 1.06)

    for bar in range(bars):
        t0 = 0.25 + bar * 4 * beat_s
        intro = bar == 0; outro = bar == bars - 1
        drop = (bar == bars // 2) and style_i not in (8,)
        root = root_midi - 24 + prog[bar % 4]
        nxt = root_midi - 24 + prog[(bar + 1) % 4]
        # hats / shaker / ride
        for s in range(16):
            t = t0 + s * step + sw(s)
            if style_i == 7:  # jazz ride pattern
                if s in (0, 4, 6, 8, 12, 14):
                    add(HO, t, vel(0.10 if s % 4 else 0.14), pan=0.25)
            elif s % 2 == 0:
                g = 0.15 if s % 4 == 0 else 0.10
                if intro: g *= 0.6
                open_hat = (s == 14 and bar % 4 == 3) or (style_i == 8 and s in (2, 6, 10, 14))
                add(HO if open_hat else H, t, vel(g), pan=0.18)
            elif rng.random() < hatdens:
                g = 0.05 if style_i in (1, 6) else 0.035
                add(H, t, vel(g), pan=0.18)
                if style_i in (1, 6) and rng.random() < 0.18:  # hat roll
                    for r in range(1, 4):
                        add(H, t + r * step / 4, vel(g * (1 - r * 0.18)), pan=0.18)
            if style_i in (3, 5) and s % 2 == 1:
                add(SH, t, vel(0.045), pan=-0.25)
            if style_i == 5 and s in (3, 6, 11, 14):
                add(RIM, t, vel(0.16), pan=-0.3)
        if not drop:
            kicks = list(kicks0)
            if bar % 4 == 3 and style_i not in (8, 9):
                kicks = sorted(set(kicks + [int(rng.choice([6, 11, 14]))]))
            if intro and style_i != 8: kicks = kicks[:2]
            for s in kicks:
                add(K, t0 + s * step + sw(s), vel(0.95 if s == 0 else 0.8))
            if not intro:
                for s in snares0:
                    add(S, t0 + s * step + sw(s), vel(0.62))
                if style_i in (0, 2, 3) and bar % 2 == 1:
                    add(S, t0 + 11 * step + sw(11), vel(0.13))
                    add(S, t0 + 15 * step + sw(15), vel(0.09))
                if style_i == 3 and rng.random() < 0.7:
                    add(S, t0 + int(rng.choice([3, 7, 14])) * step, vel(0.18))
        # bass
        if style_i == 7:  # walking
            walk = [0, 4, 7, 9] if mode_name == "major" else [0, 3, 7, 10]
            for b in range(4):
                add(bass_note(midi_f(root + walk[b]), beat_s * 0.95, rng, bright=0.2),
                    t0 + b * beat_s, 0.5)
        elif style_i == 6:  # drill slides
            add(bass_note(midi_f(root), beat_s * 1.4, rng, slide_to=midi_f(root - 2), bright=0.25), t0, 0.7)
            add(bass_note(midi_f(root + 3), beat_s, rng, slide_to=midi_f(root), bright=0.25),
                t0 + 10 * step, 0.55)
        elif style_i == 8:
            for b in range(4):
                add(bass_note(midi_f(root + 12), beat_s * 0.5, rng, bright=bright),
                    t0 + b * beat_s + step * 2, 0.42)
        elif not outro:
            add(bass_note(midi_f(root), beat_s * 1.5, rng, bright=bright), t0, 0.62)
            if style_i != 9:
                add(bass_note(midi_f(root), beat_s * 0.45, rng, bright=bright), t0 + 7 * step, 0.42)
                add(bass_note(midi_f(root + 7), beat_s * 0.4, rng, bright=bright), t0 + 10 * step, 0.33)
            add(bass_note(midi_f(nxt), beat_s * 0.4, rng, bright=bright), t0 + 14 * step, 0.38)
        else:
            add(bass_note(midi_f(root), beat_s * 3, rng, bright=bright), t0, 0.55)
        # sparse chords / melody
        if bar % 2 == 0 and not drop:
            base = root + 24
            for j, iv in enumerate(chord_ints[:3]):
                add(pluck(midi_f(base + iv), rng, pluck_kind),
                    t0 + j * rng.uniform(0.008, 0.03), 0.05, pan=-0.15 + 0.15 * j)
            if style_i == 9:  # dub echo stab
                for e in range(1, 4):
                    add(pluck(midi_f(base + chord_ints[0]), rng, pluck_kind),
                        t0 + e * 3 * step, 0.05 * (0.55 ** e), pan=0.3 if e % 2 else -0.3)
        if rng.random() < 0.55 and not intro:
            scale = [0, 3, 5, 7, 10, 12] if mode_name != "major" else [0, 2, 4, 7, 9, 12]
            for _ in range(int(rng.integers(1, 4))):
                s = int(rng.choice([0, 3, 6, 8, 11, 14]))
                note = root + 36 + int(rng.choice(scale))
                add(pluck(midi_f(note), rng, pluck_kind), t0 + s * step + sw(s),
                    rng.uniform(0.03, 0.06), pan=rng.uniform(-0.4, 0.4))
    if style_i == 2:  # lo-fi vinyl crackle, synthesised
        crackle = (rng.random(N) < 0.0006) * rng.standard_normal(N) * 0.08
        out[:, 0] += crackle; out[:, 1] += np.roll(crackle, 37)
        out += rng.standard_normal((N, 2)) * 0.0012
    # fade out last 2s, tiny fade in
    fi = int(0.02 * SR); out[:fi] *= np.linspace(0, 1, fi)[:, None]
    fo = int(2.0 * SR)
    out[-fo:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fo)))[:, None]
    out = np.tanh(out * 1.12) / 1.12
    meta = dict(number=i, title=title, style=name, bpm=round(bpm, 1),
                key=f"{key_name} {mode_name}", bars=bars,
                duration_s=round(N / SR, 3), seed=20261223000 + i * 7919)
    return out, meta

def measure_lufs(path):
    r = subprocess.run(["ffmpeg", "-i", path, "-af",
                        "loudnorm=print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    m = re.findall(r'"input_i"\s*:\s*"(-?[\d.]+)"', r.stderr)
    tp = re.findall(r'"input_tp"\s*:\s*"(-?[\d.]+)"', r.stderr)
    return (float(m[-1]) if m else None, float(tp[-1]) if tp else None)

def main():
    start, end = int(sys.argv[1]), int(sys.argv[2])
    os.makedirs(f"{OUT}/mp3", exist_ok=True); os.makedirs(f"{OUT}/wav", exist_ok=True)
    rows = []
    for i in range(start, end):
        sig, meta = render(i)
        base = f"beat-{i:03d}"
        wav_path = f"{OUT}/wav/{base}.wav"; mp3_path = f"{OUT}/mp3/{base}.mp3"
        # first pass write, measure, gain to -16 LUFS, peak cap -1.2 dBTP
        wavfile.write(wav_path, SR, (np.clip(sig, -1, 1) * 32767).astype(np.int16))
        lufs, tp = measure_lufs(wav_path)
        gain_db = -15.72 - lufs  # MP3 encode lands ~0.28 LU lower; target -16.0 MP3
        if tp + gain_db > -1.2: gain_db = -1.2 - tp
        sig2 = sig * (10 ** (gain_db / 20))
        wavfile.write(wav_path, SR, (np.clip(sig2, -1, 1) * 32767).astype(np.int16))
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", wav_path,
                        "-codec:a", "libmp3lame", "-b:a", "192k", mp3_path], check=True)
        lufs2, tp2 = measure_lufs(mp3_path)
        meta.update(file_mp3=f"mp3/{base}.mp3", file_wav=f"wav/{base}.wav",
                    lufs_mp3=lufs2, true_peak_dbtp=tp2,
                    sha256_mp3=hashlib.sha256(open(mp3_path, "rb").read()).hexdigest())
        rows.append(meta)
        print(base, meta["title"], meta["style"], meta["bpm"], meta["key"],
              meta["duration_s"], "LUFS", lufs2, "TP", tp2, flush=True)
    with open(f"{OUT}/index-part-{start:03d}-{end-1:03d}.json", "w") as fh:
        json.dump(rows, fh, indent=1)

if __name__ == "__main__":
    main()

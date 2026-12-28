#!/usr/bin/env python3
"""Build index.md/csv/json and README.md for raw template beats 000-199.
Reads index-part-000-099.json, adds .aup3 sizes/hashes, verifies all
four formats exist for every beat. Bugs are free !!!
"""
import csv, hashlib, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""): h.update(chunk)
    return h.hexdigest()

def main():
    rows = []
    for part in ("index-part-000-099.json", "index-part-100-199.json"):
        rows += json.load(open(os.path.join(HERE, part)))
    rows.sort(key=lambda r: r["number"])
    assert [r["number"] for r in rows] == list(range(200)), "need beats 000-199"
    for r in rows:
        i = r["number"]; base = os.path.join(HERE, f"beat-{i:03d}", f"{i:03d}")
        for ext in ("wav", "mp3", "mid", "aup3"):
            p = base + "." + ext
            if not (os.path.exists(p) and os.path.getsize(p) > 1000):
                sys.exit(f"missing/small: {p}")
            r[f"{ext}_bytes"] = os.path.getsize(p)
            r[f"sha256_{ext}"] = sha256(p)
            r[f"{ext}_path"] = f"beat-{i:03d}/{i:03d}.{ext}"
    json.dump(rows, open(os.path.join(HERE, "index.json"), "w"), indent=1)
    fields = ["number","name","style","bpm","key","bars","swing","duration_s",
              "seed","drum_notes","bass_notes","wav_bytes","mp3_bytes",
              "mid_bytes","aup3_bytes","sha256_wav","sha256_mp3",
              "sha256_mid","sha256_aup3","wav_path","mp3_path","mid_path","aup3_path"]
    with open(os.path.join(HERE, "index.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields); w.writeheader()
        for r in rows: w.writerow({k: r[k] for k in fields})
    total = {e: sum(r[f"{e}_bytes"] for r in rows) for e in ("wav","mp3","mid","aup3")}
    lines = ["# Raw template beats 000–199 — index", "",
             "Kick, snare/clap, hard hi-hat and deep bass/sub only. No keyboard,",
             "synthesiser or melodic notes on top. Bugs are free !!!", "",
             "| Beat | Style | BPM | Key | Bars | Seconds | WAV | MP3 | MIDI | Audacity |",
             "|---|---|---:|---|---:|---:|---|---|---|---|"]
    for r in rows:
        i = r["number"]
        lines.append(f"| {i:03d} | {r['style']} | {r['bpm']:.1f} | {r['key']} | {r['bars']} "
                     f"| {r['duration_s']:.1f} | [wav](beat-{i:03d}/{i:03d}.wav) "
                     f"| [mp3](beat-{i:03d}/{i:03d}.mp3) | [mid](beat-{i:03d}/{i:03d}.mid) "
                     f"| [aup3](beat-{i:03d}/{i:03d}.aup3) |")
    lines += ["", "Hashes and byte sizes for every file: `index.json` / `index.csv`."]
    open(os.path.join(HERE, "index.md"), "w").write("\n".join(lines) + "\n")
    bpm = [r["bpm"] for r in rows]; dur = [r["duration_s"] for r in rows]
    readme = f"""# BUGWORLD new beats — 200 raw template beats, 000–199

200 raw template beats made at Douglas Westbury's request, following his
approved template beat 000 (92 BPM, A minor), which he loved.

## The recipe

Raw beat only: **kick, snare/clap, hard hi-hat and deep bass/sub**.
No keyboard, no synthesiser, no melodic notes on top, no vocals, no
guitar — nothing hard-coded for Douglas to fight when he puts his own
material over the top. Each beat is a template: adapt it, slow it down
or speed it up. The variations mix things up in drums, bass, tempo and
pattern only, across boom-bap, trap half-time, lo-fi swing, funk,
dancehall, afrobeat, drill, jazz swing, house and dub one-drop.
Tempo {min(bpm):.1f}–{max(bpm):.1f} BPM, length about {min(dur):.0f}–{max(dur):.0f} seconds each.

Every sound is synthesised from scratch with free tools. No samples,
and nothing taken from the NEW BEATS Facebook group or anywhere else;
that group was reference for feel only, and these beats are wholly
original.

## Four formats each

Every beat lives in its own folder, `beat-000` to `beat-199`, with
files named by number only:

- `NNN.mid` — MIDI, drums (channel 10) and sub bass (channel 1) only,
  so the pattern and tempo can be edited freely
- `NNN.mp3` — MP3, 192 kbps, for listening and sharing
- `NNN.wav` — WAV, 16-bit 44.1 kHz stereo, full quality
- `NNN.aup3` — Audacity project, ready to open and build on

Filenames carry no dates on purpose: the beats live in `newbeats`
nested inside a dated journal folder, so the date is already in the
path, and the creation date is inspectable from file and commit
metadata. Names stay very simple — just 000–199 now, ultimately
000–999.

## Adapting a beat

- **Tempo:** open the `.mid` in a sequencer and change the tempo, or
  use Audacity's Change Tempo effect on the `.aup3` / `.wav`.
- **Pattern:** edit the drum and bass notes in the `.mid`.
- **On top:** record or write your own parts over the `.wav` in
  Audacity — the top is deliberately empty for you.

## Making them again

- `make_200_raw_beats.py` — synthesises all 200 beats (WAV/MP3/MIDI),
  fixed seeds, no samples. Beat 000 regenerates the approved template.
- `make_aup3_projects.py` — wraps each WAV in an Audacity project.
- `build_index.py` — rebuilds `index.md` / `index.csv` / `index.json`
  (tempo, style, key, duration, sizes, SHA-256 hashes) and this README.

Sizes: WAV {total['wav']/1e6:.0f} MB, MP3 {total['mp3']/1e6:.0f} MB,
MIDI {total['mid']/1e6:.1f} MB, Audacity {total['aup3']/1e6:.0f} MB.

Open source under the repository's Apache-2.0 licence.

Bugs are free !!!
"""
    open(os.path.join(HERE, "README.md"), "w").write(readme)
    print("index built:", len(rows), "beats; totals", total)

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Build index (md/csv/json), README, main zip + batch zips of ten.
Each beat: beat-NNN.aup3 + beat-NNN.wav + beat-NNN.mp3 = 300 files + index.
Bugs are free !!!
"""
import csv, glob, json, os, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
rows = []
for f in sorted(glob.glob(f"{HERE}/index-part-*.json")):
    rows += json.load(open(f))
rows.sort(key=lambda r: r["number"])
assert len(rows) == 100 and [r["number"] for r in rows] == list(range(100))
for r in rows:
    base = f"beat-{r['number']:03d}"
    r["file_aup3"] = f"aup3/{base}.aup3"
    for k in ("file_aup3", "file_wav", "file_mp3"):
        p = os.path.join(HERE, r[k])
        assert os.path.exists(p) and os.path.getsize(p) > 10000, p
        r[k + "_bytes"] = os.path.getsize(p)

with open(f"{HERE}/index.json", "w") as fh:
    json.dump(rows, fh, indent=1)
cols = ["number", "title", "style", "bpm", "key", "bars", "duration_s",
        "lufs_mp3", "true_peak_dbtp", "file_aup3", "file_wav", "file_mp3", "seed"]
with open(f"{HERE}/index.csv", "w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=cols, extrasaction="ignore")
    w.writeheader(); w.writerows(rows)

lines = ["# BUGWORLD Beats 000–099", "",
         "100 new original beats, made 23 December 2026. Every sound synthesised",
         "from scratch with free tools. No samples, nothing taken from the",
         "NEW BEATS group or anywhere else. Bugs are free !!!", "",
         "Tonight's prototype beat (62.9 BPM, A minor, under Douglas's guitar",
         "song) is kept separate; these are 100 new beats named 000 to 099.", "",
         "Each beat is here three ways: Audacity project (.aup3, single stereo",
         "track; newer Audacity should open and convert it), WAV master",
         "(16-bit 44.1 kHz) and MP3 (192 kbps). 300 files plus this index.", "",
         "Styles: ten each of boom-bap, trap half-time, lo-fi swing, funk,",
         "dancehall, afrobeat, drill, jazz swing, house, dub one-drop.",
         "Tempo 66.4–146.5 BPM, length about 31–37 seconds, mastered to",
         "about −16 LUFS, true peak below −1 dBTP.", "",
         "| Beat | Title | Style | BPM | Key | Seconds | LUFS |",
         "|---|---|---|---:|---|---:|---:|"]
for r in rows:
    lines.append(f"| beat-{r['number']:03d} | {r['title']} | {r['style']} | "
                 f"{r['bpm']} | {r['key']} | {r['duration_s']} | {r['lufs_mp3']} |")
lines += ["", "Regenerate with make_100_beats.py and make_aup3_projects.py (seeds in index.json)."]
open(f"{HERE}/index.md", "w").write("\n".join(lines) + "\n")
open(f"{HERE}/README.md", "w").write("\n".join(lines[:20]) + "\n\nSee index.md for the full list.\n")

def make_zip(path, numbers):
    if os.path.exists(path): os.remove(path)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for name in ("index.md", "index.csv", "index.json", "README.md",
                     "make_100_beats.py", "make_aup3_projects.py"):
            z.write(os.path.join(HERE, name), f"bugworld-beats-100/{name}")
        for i in numbers:
            for sub, ext in (("aup3", "aup3"), ("wav", "wav"), ("mp3", "mp3")):
                z.write(os.path.join(HERE, sub, f"beat-{i:03d}.{ext}"),
                        f"bugworld-beats-100/{sub}/beat-{i:03d}.{ext}")
    with zipfile.ZipFile(path) as z:
        names = z.namelist()
    counts = {e: sum(1 for n in names if n.endswith("." + e)) for e in ("aup3", "wav", "mp3")}
    print(os.path.basename(path), os.path.getsize(path), "bytes, entries", len(names), counts)
    return counts

os.makedirs(f"{HERE}/batch-zips", exist_ok=True)
for s in range(0, 100, 10):
    make_zip(f"{HERE}/batch-zips/bugworld-beats-{s:03d}-{s+9:03d}.zip", range(s, s + 10))
make_zip(f"{HERE}/bugworld-beats-000-099.zip", range(100))
print("done")

# Beat 000 — raw beat template

Renamed by Douglas Westbury's ruling on 2026-12-28: prototype-002 is
now **beat 000**, the first of the set (001–199 follow). File
names are just the number.

Raw beat only — kick, snare/clap, hard hi-hats and deep sub bass,
with no keyboard/synthesiser melodic layer hard-coded on top, so
Douglas can put his own material over it without fighting anything.
92 BPM, A minor, 12 bars, 31.304 s, loopable, hip-hop swing. It is a
template to adapt: slow it down or speed it up as needed (Audacity
Change Tempo, or the MIDI at any tempo). Wholly original synthesis,
no samples.

## Four formats

| File | What |
|---|---|
| `000.mid` | MIDI — drums + sub bass only, no melodic track |
| `000.mp3` | MP3, 192 kbps |
| `000.wav` | WAV, 16-bit 44.1 kHz stereo |
| `000.aup3` | Audacity project — one stereo track named `000`, ready to download and open on Douglas's Windows machine |

`000.aup3`: 11,534,336 bytes, SHA-256
`9945d544b9743c81a37f00996ac23bd0fe2c4ec5c70b2ebcfc30d7517d6d6447`.
Made with Audacity 3.4.2 (headless, Xvfb + mod-script-pipe) by
importing `000.wav`; verified by reopening in Audacity (track `000`,
2 channels, 0–31.3044 s) and SQLite integrity check (`ok`; tables
`project`, `autosave`, `sampleblocks`).

Bugs are free !!!

# Journal — 2026-12-28

Bugs are free !!!

## RUN22.4 (v2.5-draft5) ready for GitHub

Love ruled today: push the new version for each operating system to

1. https://github.com/bugworld2026/bughub
2. this journal, bugworldorg/2026 projects/journal/2026-12-28/

RUN22.4 combines purge hardening with the Python generation gate:
journal-first (`.bughub/runtime/bugworld-journal.json`, bugbase.db
at the Python+Node toolchain handover), `bugworld-generator.go`
beside its verified prebuilt, no git/curl in IPO, py_compile at the
toolchain stage. A new user needs no Python, Node, Go, git or curl
to reach Grade 0.2.

- Windows amd64 — 22,658,048 B — e5ffac82…dfc318 — **PASSED on
  BUGBASE-PC1** today: verify 8/8, purge about 1s, both instances
  DONE Grade 0.2, six-port health ok, delete gone, ports free.
- Linux amd64 — 22,020,280 B — 93df1472…b2d336 — **PASSED**
  160/160, including bare-machine simulation (Go/Node/npm/Python/
  git/curl hidden from PATH).
- macOS arm64 — 21,114,546 B — a96dc9d2…5362c — cross-compiled,
  unsigned, **not yet run on a real Mac**.
- macOS amd64 — 22,302,192 B — 4ebdf7a9…e9cf4 — same honest status.
- Android: unchanged, v1.0.0.15 remains current. No new APK today.

Source goes to bughub under `installers/run22.4/`; the four
binaries go as Release assets with SHA256SUMS, not into git
history. Full hashes in the bughub README and release notes.

Bugs are free !!!

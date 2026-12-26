# Journal — 2026-12-26

## bugworld-installers-macos-android/

Backup snapshot of the macOS/Android BUGWORLD installer work done on
26 December 2026 (MIA with MC, Cockney Muse), at Douglas's direction.
Updated to **v1.0.0.12** later the same day.

Context (Douglas, 26 Dec 2026): IPO = Initial Probationary
Onboarding, the pre-foundation regime — the installer itself creates
and starts unelevated UBI, unelevated UCI and the Bughub
Orchestrator, in two enforced sets (bugworld_project_0 /
bugworld_project_1; a nest could hold ten, never just one). The
initialize_ipo_regime scripts achieve that pre-foundation substrate;
the first foundation built on it is the first set of nine canonical
Bugworld services (including the unelevated UBI/UCI already met),
and the second foundation is built on the first. Scenario one (naked
sibling pair) is unavailable on Android.

- Android **v1.0.0.12** guided terminal (new): in-app terminal panel
  with scrollable output, command input + Run button, tappable
  examples, and buttons showing their terminal equivalents. Safe
  allowlisted commands only, in Go (internal/terminal, with tests)
  against the app-private Bugworld sandbox: help, ls, pwd, cd, cat
  (32 KB cap, binary refused), tree (capped), ports, status,
  manifest, echo, clear, whoami, lessons. No real shell, no arbitrary
  exec, no network; metacharacters rejected; traversal/symlink
  escapes blocked (tested). Options note:
  bugworld-installers-macos-android/docs/terminal-options-2026-12-26.md.
  **Not yet phone-tested.** macOS v1.0.0.12 parity build (version
  stamp/help/menu; terminal is an Android learning feature),
  unsigned/unnotarised, not run on a real Mac.
- Android v1.0.0.11 (username + ENV questions; ENV as open as
  possible, any characters, any length within reason — the FSC62++
  BUGWORLD Alphabet, a-z, 0-9, A-Z, dash 63rd, underscore 64th, is
  suggested, not a constraint). Phone-proven 26 Dec 2026 ~17:09 GMT:
  Username x / ENV 0 fields, Materialise stored them, six localhost
  servers running.
- Android v1.0.0.10 (smaller Bugball icon, blue ball on white, ~69% of
  icon width — Douglas: "we've solved the problem of what it should
  look like"). Phone-tested 26 Dec 2026 ~16:52 GMT: Materialise and
  Start servers passed.
- Android stage two complete and phone-proven since v1.0.0.9:
  materialise (scenario two, bugworld_project_0 5026/5005/5004,
  bugworld_project_1 5126/5105/5104), six localhost-only servers
  (Orchestrator/UBI/UCI per instance), background foreground-service
  running with notification, clean stop.

This is a journal backup — a snapshot of where the work stood today.
The canonical download home remains **bugworld2026/bughub**
(installers/macos-android/ source; binaries as Releases there).
Work there may supersede this snapshot.
Binaries/PNGs are not in this snapshot (text only); sizes, SHA-256
hashes and Drive links are recorded in
bugworld-installers-macos-android/MANIFEST.md and
bugworld-installers-macos-android/CHECKSUMS-v1.0.0.12.txt. Full
build/verification record:
bugworld-installers-macos-android/LEDGER-macos-android-installers-2026-12-26.md
(note: ledger lines saying a version was "not yet phone-tested"
predate any later phone proof recorded above).

Bugs are free !!!

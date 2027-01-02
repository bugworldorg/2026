# Journal — 2 January 2027

## BUGBASE-PC2 RUN23 loop closed

Douglas tested the published RUN23 Windows GUI installer on
BUGBASE-PC2: `BUGWORLD-Setup-RUN23-windows-amd64.exe`,
27,714,048 bytes, SHA-256
`fb5c96587cd256ae2dc9042895b3027877baae4eeef20bec5c571b69d4e333a5`
(hash matched). GUI initialize scenario two, username x, ENV 0;
both tenancies DONE at Grade 0.2; 34 links verified; independent
health check HTTP 200 on all six ports (5004, 5005, 5026, 5104,
5105, 5126). Terminal delete chose `bugworld_project_0` only,
subsidiary then dominant purged, project verified gone, and
independent validation showed the project absent and all six
ports not listening. The scan found an authentic root pair at
`C:\` and an incomplete home pair (a lone stale home `dbug`
folder); Douglas renamed those other instances
(`C:\.bughub_261201`, `C:\dbug_261204`, home `dbug_260303`) so
future tests do not overwrite them. Go and Node were present on
PC2, so it was not a clean-machine test. Feedback for a next
build: remove the defaults-table Status column referring to
rulings by Love entirely; the "Still working…" heartbeat
continued after DONE and should overwrite/latest-only and stop
at done; copy button on GUI terminal output; no "Love said"
wording or mention of rulings in beginner text; clean
Windows 10+ beginner, no Go/Python, GUI first; fix "log below"
(the log is above); better stop/cancel control; scan/delete
wording mislabels a two-instance project "legacy single pair";
delete under a surviving dominant does not notify it or release
leases (protocol open).

## Android BUGWORLD v1.0.0.16 phone test complete

`BUGWORLD-Android-v16-target36.apk`, 10,868,091 bytes, SHA-256
`8d15065e775ef487d090806150657e8a7c80d6f892caa8f68a4579d0119b77cb`,
versionCode 16, versionName 1.0.0.16, targetSdk 36, permanently
signed with the same key as v13–v15. Douglas installed it over
v1.0.0.15 without uninstalling: GUI opened with the original
bugball, scenario two x/0, Materialise succeeded, guided
terminal tree/ports/manifest and Copy output worked, Start
servers ran six localhost servers with ports confirmed running,
Stop servers worked and ports returned to not running. Samsung
Auto Blocker was off for the install and turned back ON
afterwards. macOS remains v1.0.0.15, unsigned, not run on a real
Mac; no macOS v16 exists.

At Douglas's direction ("Record Android v16 in the three places
now") v16 was recorded on 2 Jan 2027: APK, checksums and ledger
on the dbugproductions@gmail.com Drive (APK:
https://drive.google.com/file/d/1QeeqPHQ26CjMrY8YHPdb2VfCKbde8K_1/view?usp=drivesdk),
source in bugworld2026/bughub `installers/macos-android/`
(commit 602e5913b3da35980bf355392c35b09d94e76e43), and this
dated journal entry with `CHECKSUMS-v1.0.0.16.txt` and
`LEDGER-macos-android-installers-2026-12-29-v16.md` alongside.
Note: the embedded `cmd/BUGWORLD/bugball.png` (SHA-256
`a7a9381798829219990d3037945c2d35c57957219e7e587432bcda615f0aed92`)
is a binary file and is not in the text snapshot push; it is in
the APK and its hash is in the checksums file.

Bugs are free !!!

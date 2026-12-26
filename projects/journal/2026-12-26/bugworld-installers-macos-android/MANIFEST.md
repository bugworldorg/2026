# Binary manifest — 2026-12-26 journal snapshot

Snapshot push is UTF-8 text only, so binaries and PNG icons are not
committed here. This manifest records them so the snapshot is a
complete record. Canonical download home: **bugworld2026/bughub**
(source under installers/macos-android/; v9 binaries as Release
assets). This journal copy is a backup and may be superseded there.

Drive folder (dbugproductions@gmail.com):
https://drive.google.com/drive/folders/1pDxtKEINehTJFWbJ7X3Y0NtExY2xZ86Q

## Android + macOS v1.0.0.12 (current; guided terminal, NOT yet phone-tested)

Android guided terminal (internal/terminal + tests; allowlisted
help/ls/pwd/cd/cat/tree/ports/status/manifest/echo/clear/whoami/
lessons, sandbox-confined). IPO/first-foundation context is in the
journal README. Full hashes also in CHECKSUMS-v1.0.0.12.txt.

- BUGWORLD-Android-v12-target36.apk — 10,626,425 B
  sha256 2d9b32c67e6d4df3d8e71a2ea83173a44a5509264f81ae01a4afa21ba681f50a
  org.bugworld.setup, versionCode 12, versionName 1.0.0.12,
  label BUGWORLD, minSdk 16, targetSdk 36, debug-signed
  (fresh cert per build — uninstall previous first)
  Drive: https://drive.google.com/file/d/1JBJABfaJu7droxOm2g_9wX19agA-QXet/view?usp=drivesdk
- BUGWORLD-Setup-macOS-arm64-v1.0.0.12 — 3,592,578 B
  sha256 b7a8a7514ecb1228c67cef713eb325c33675da744b8b110ded6f8e6c9c6ae3b3
- BUGWORLD-Setup-macOS-amd64-v1.0.0.12 — 3,630,576 B
  sha256 36201302fdc29350bbdc6ad12aa76d29631caac7d54dd964fe98ddf76ebeb3bd
- BUGWORLD-macOS-arm64-v1.0.0.12.app.zip — 2,362,613 B
  sha256 59e610836beaa2b5dfaf5b4c03769455105d8d88aa2a50bc0954d15f4ec69d26
- BUGWORLD-macOS-amd64-v1.0.0.12.app.zip — 2,435,242 B
  sha256 efb9bc72eb41e7bd6881b9f67ab1d0ccd15f64d9f4c746094316053771dd9847
  macOS v12 unsigned/unnotarised, not run on a real Mac.
  (Individual Drive file links for the macOS v12 binaries were not
  in the local ledger at snapshot time; they are in the Drive
  folder above.)

## Android v1.0.0.11 (phone-proven 26 Dec 2026 ~17:09 GMT)

- BUGWORLD-Android-v11-target36.apk — 10,487,161 B
  sha256 2a7539a449bcf2616d8accf1c626b2b212653b3f7f2cac2d8503ef5c79e15f07
  org.bugworld.setup, versionCode 11, minSdk 16, targetSdk 36,
  debug-signed (fresh cert per build — uninstall previous first)
  Drive: https://drive.google.com/file/d/1bjP2vdcXgavo5XIuXg0EGH-29k37BFDm/view?usp=drivesdk

## Android v1.0.0.10 (smaller Bugball icon; phone-tested ~16:52 GMT)

- BUGWORLD-Android-v10-target36.apk — 10,409,337 B
  sha256 926ffe05377575038cf130565626a1913aa8dc846f7fbd725c7725a884dbc5d7
  Drive: https://drive.google.com/file/d/18eOVBSttyd1-GnDz2txnoGoMs4hKdrbN/view?usp=drivesdk

## macOS v1.0.0.10 (unsigned, not run on a real Mac)

- BUGWORLD-Setup-macOS-arm64-v1.0.0.10 — 3,592,546 B
  sha256 b95eda3893142b98c930581cf4d7b599673f207589f2994d40add42ff7a922d9
  Drive: https://drive.google.com/file/d/1V1B_lFqpchM2JfCPgCyWEBaNIN-XGRqq/view?usp=drivesdk
- BUGWORLD-Setup-macOS-amd64-v1.0.0.10 — 3,630,544 B
  sha256 fc8b549b8c7094a2dab5be310dc475b55b362a736d8085a6d705d847bddcb514
  Drive: https://drive.google.com/file/d/1nP-vQnNV18GMWKEbcrJiQuqHkhI5Hte_/view?usp=drivesdk
- BUGWORLD-macOS-arm64-v1.0.0.10.app.zip — 2,362,358 B
  sha256 d781ec1c96458b516f76698446b0a9fdb9671e86069e4c62774254ee6459c6e8
  Drive: https://drive.google.com/file/d/14yGam26nts8q_GSGoj36by6VYpzyh4K-/view?usp=drivesdk
- BUGWORLD-macOS-amd64-v1.0.0.10.app.zip — 2,434,318 B
  sha256 44be8d16131f1ef604dac0159aa05344cf10c84dba85c35569d9236cb26d6995
  Drive: https://drive.google.com/file/d/1Re-S9RhaopcwYTmp7QynG6gwrzOCMoUT/view?usp=drivesdk

## v1.0.0.9 (published in canonical home)

- Source: bugworld2026/bughub commit
  e692dfe7074d05f2dd74788e642cbb3ab8f38d62 (installers/macos-android/)
- Binaries: https://github.com/bugworld2026/bughub/releases/tag/v1.0.0.9-installers
  (Android v9 APK 10,466,681 B, sha256
  57ff1e5608d5294116134a80d816ee8c0dcfd47099fea7694877ecf036b4923b;
  macOS v9 raw + .app.zip; ledger)

## Icons (PNG, not committed)

- Bugball: glossy blue ball (bugworld2026 org avatar), padded to 49%
  of a 1024x1024 canvas for v10/v11/v12, white adaptive-icon background;
  renders ~69% of launcher icon width. macOS .icns likewise ~69% on
  white. Source PNGs live with the build (cmd/BUGWORLD/appicon.png,
  bugball.png) and on Drive builds above.

## Embedded RUN20 shell pair (committed here, byte-for-byte)

- internal/run20scripts/initialize_ipo_regime.v2.2-draft2.sh — 584,421 B
  sha256 3ff101a5d8f83fc251cb48c72f567e5cbf1a36d270c184cefe1da0520cefa68d
- internal/run20scripts/delete_ipo_regime.v2.2-draft2.sh — 99,977 B
  sha256 9e774ce5c3d1ff2ce3071daa11e03f9feae14bb9dce7c994371641d5b1075738

Toolchain: Go 1.23.4 actually used (MC's pinned 1.25.5 rebuild remains
an option), Temurin JDK 17, Android SDK 34/36, patched gogio (see
docs/gogio-patch.md). All free. Bugs are free !!!

## v1.0.0.13 binaries (26 Dec 2026, text snapshot excludes binaries)

- BUGWORLD-Android-v13-target36.apk 10630523 B sha256 881e8105f254dc526fc765ec5c40df42aa79ed9ef4a5d39d086eb04573da2773 signer cert 7d7d0647d369fb5618242c6d7482d91a93bf77dfcb74d19d36e2684678ac0be4 Drive https://drive.google.com/file/d/1lAzXizaQ9kcKo1hR8FddgqcBC-rdiYtr/view?usp=drivesdk
- BUGWORLD-Setup-macOS-arm64-v1.0.0.13 3592578 B sha256 96125af1e322518cbe897b8c93997ff767c18dcd6077eddaf6b4905d5c912e93 Drive https://drive.google.com/file/d/1y4cBCJoMmzQ9yBZgtut-qZE-3E6I6uKp/view?usp=drivesdk
- BUGWORLD-Setup-macOS-amd64-v1.0.0.13 3630576 B sha256 89675b4ae53f00caf2795f690ca6273ef665b525511e30af0c258fccfa4262c3 Drive https://drive.google.com/file/d/1jDXU5YDcM9pfXS4JEuVihsCuW9oGY1XN/view?usp=drivesdk
- BUGWORLD-macOS-arm64-v1.0.0.13.app.zip 2362610 B sha256 1f954a092cf35b114aa138e80bd285ec10560f659687ff9b1b1d573ec9ece4e1 Drive https://drive.google.com/file/d/1JZ_njVePlmO3ZlijdP6xCUpXq5oqZaaC/view?usp=drivesdk
- BUGWORLD-macOS-amd64-v1.0.0.13.app.zip 2435242 B sha256 3aeb12e27052d62608aaac7efde9dc527732444ac6de548ca697edd84d6e7840 Drive https://drive.google.com/file/d/1joNTK1Yf65BjAh6rG21jJ0bfm69NCyVW/view?usp=drivesdk
- CHECKSUMS-v1.0.0.13.txt Drive https://drive.google.com/file/d/1m9GoLqPrtB6Uvbc4ieVvNbqmpennFWNh/view?usp=drivesdk


## v1.0.0.14 (26 Dec 2026)

Douglas phone-tested v13 installed/open, terminal visible, display too big / Run unreachable. v14 layout fix, permanently signed, overwrite over v13 pending test. APK 10,634,619 B sha256 d2182001b391c7cacdac2f4fdeb459cf2227998d7417ed65077ded9950ab9cde, Drive https://drive.google.com/file/d/17FVi5ZFkBY42yAxvbBuJz8M9tSTQD_Dw/view?usp=drivesdk . macOS v14 parity unsigned unverified. Binaries in Drive folder + bughub Release (parent browser step).

## v1.0.0.15 binaries (26 Dec 2026)
- BUGWORLD-Android-v15-target36.apk 10634619 B sha256 dfcd4ce0c9490a6f8930b00bab42e7dc6f115fc7de72ecc683d6ebd1142e47e1 Drive https://drive.google.com/file/d/1xQ27T8SxVrofW9N7zLphs6Zl8maKo-yd/view?usp=drivesdk
- macOS arm64/amd64 raw + app.zip v1.0.0.15 hashes in CHECKSUMS-v1.0.0.15.txt, Drive folder https://drive.google.com/drive/folders/1pDxtKEINehTJFWbJ7X3Y0NtExY2xZ86Q

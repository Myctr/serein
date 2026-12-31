# Store Listing Pack

Ready-to-paste App Store Connect and Google Play listing assets for Duskfern.

## Product

| Field | Value |
| --- | --- |
| App name | Duskfern |
| Name check | App Store and Google Play searches on 2026-12-31 found no existing Duskfern app |
| Tagline | Calm sounds for sleep, focus, and everything between. |
| iOS bundle ID | `com.myctrdev.duskfern` |
| Android package | `com.myctrdev.duskfern` |
| Version | `1.0.0` (build 1 / versionCode 1) |
| Business model | Paid app — one-time purchase, no IAP, no subscriptions |
| Suggested price | US$3.99 (€3.99 equivalent local tiers) |
| Primary category | Health & Fitness |
| Secondary category | Lifestyle |
| Age rating | 4+ |
| Privacy label | Data Not Collected |
| Content rights | No third-party content |
| Login / demo account | None required |
| Ads / tracking | None |

## Listing copy

Localized metadata lives in `store/metadata/`:

- `en.json` — English
- `tr.json` — Türkçe
- `de.json` — Deutsch
- `fr.json` — Français
- `ar.json` — العربية

Each file contains subtitle, short description, promotional text, full
description, keywords, release notes, URLs, pricing, privacy label, and the
three screenshot captions.

Validate everything:

```bash
npm run store:validate
```

## Submission pack

Paste-ready text files and field-by-field console guides are in
`store/submission/`:

- `README.md` — index and submission order
- `APP_STORE_CONNECT.md` — App Store Connect fields, URLs, review notes, checklist
- `GOOGLE_PLAY_CONSOLE.md` — Play Console fields, translations, testing, release
- `APP_PRIVACY.md` — Apple “Data Not Collected” answers
- `DATA_SAFETY.md` — Google Play “No data collected/shared” answers
- `AGE_RATINGS.md` — Apple 4+ and Google Play Everyone questionnaire answers
- `REVIEW_NOTES.txt` — paste into App Review Information
- `SCREENSHOTS.md` — screenshot/graphic mapping and sizes
- `app-store/<locale>/*.txt` — paste-ready App Store copy
- `google-play/<locale>/*.txt` — paste-ready Google Play copy

Regenerate the paste-ready text files after editing `store/metadata/*.json`:

```bash
npm run store:submission
```

## Screenshots and Play graphics

Generated from `store/metadata/*.json` with:

```bash
swift scripts/generate-store-screenshots.swift
swift scripts/generate-play-graphics.swift
```

Google Play graphics:

```text
store/graphics/play-icon-512.png                 512 × 512
store/graphics/play-feature-graphic-1024x500.jpg 1024 × 500
```

Folders:

```text
store/screenshots/ios/iphone-6.9/<locale>/{library,player,privacy}.jpg
store/screenshots/ios/iphone-dynamic-island/<locale>/{library,player,privacy}.jpg
store/screenshots/ios/ipad-13/<locale>/{library,player,privacy}.jpg
store/screenshots/android/<locale>/{library,player,privacy}.jpg
```

Dimensions:

| Folder | Size |
| --- | --- |
| `ios/iphone-6.9` | 1320 × 2868 |
| `ios/iphone-dynamic-island` | 1206 × 2622 |
| `ios/ipad-13` | 2064 × 2752 |
| `android` | 1080 × 1920 |

## URLs

The metadata uses the live GitHub Pages base URL, deployed by the
`Deploy legal site` workflow:

```text
https://myctr.github.io/duskfern/
```

The public pages are:

- `/{locale}/privacy/`
- `/{locale}/terms/`
- `/{locale}/support/`

The locale landing pages (`/{locale}/`) link all three. Re-check these URLs
after any legal copy change before pasting them into the store consoles.

## Review notes

The reviewed, paste-ready review notes are in
`store/submission/REVIEW_NOTES.txt`. They cover the paid/offline/no-login model,
the core playback + timer flow, on-device privacy, and CC0/UFL licensing.

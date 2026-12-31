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

## Screenshots

Generated from `store/metadata/*.json` with:

```bash
swift scripts/generate-store-screenshots.swift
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

```text
Duskfern is a paid, offline noise app. No account or sign-in is required. No
third-party ads, analytics, tracking, or ATT prompt are included.

Core flow:
1. Open Sounds and choose one of nine ambient loops.
2. Press play, adjust volume, or set a sleep timer from 5 minutes to 8 hours.
3. Enable Fade out to lower the volume in the final 20 seconds.
4. Save favorites from the heart icon and reopen recently played sounds.
5. Change language or theme in Settings.

The app is a one-time paid download; there are no subscriptions and no in-app
purchases. Audio loops are original CC0 works and fonts are used under the
Ubuntu Font Licence 1.0 (see NOTICE in the repository).
```

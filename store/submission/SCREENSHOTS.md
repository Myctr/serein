# Screenshots and Graphics — Duskfern

## Screenshot order

Use this order everywhere: **1 library → 2 player → 3 privacy**.

| Order | Concept | iOS file | Android file |
| --- | --- | --- | --- |
| 1 | Sound library | `library.jpg` | `library.jpg` |
| 2 | Player, timer, fade-out | `player.jpg` | `player.jpg` |
| 3 | Private / paid model | `privacy.jpg` | `privacy.jpg` |

## App Store

Required sizes:

| Slot | Folder | Dimensions |
| --- | --- | --- |
| iPhone 6.9" Display | `store/screenshots/ios/iphone-6.9/<locale>/` | 1320 × 2868 |
| iPad 13" Display | `store/screenshots/ios/ipad-13/<locale>/` | 2064 × 2752 |

Optional extra iPhone size (if shown in App Store Connect):

| Slot | Folder | Dimensions |
| --- | --- | --- |
| iPhone 6.2"/6.3" Display | `store/screenshots/ios/iphone-dynamic-island/<locale>/` | 1206 × 2622 |

Locales: `en`, `tr`, `de`, `fr`, `ar`.

## Google Play

| Asset | Path | Dimensions |
| --- | --- | --- |
| Phone screenshots | `store/screenshots/android/<locale>/` | 1080 × 1920 |
| App icon | `store/graphics/play-icon-512.png` | 512 × 512 PNG |
| Feature graphic | `store/graphics/play-feature-graphic-1024x500.jpg` | 1024 × 500 JPEG |

Locales: `en`, `tr`, `de`, `fr`, `ar`.

Google Play requires at least 2 phone screenshots; upload all 3. Tablet
screenshots are optional.

## Regenerating assets

```bash
# 60 localized marketing screenshots (4 sizes × 5 locales × 3 concepts)
swift scripts/generate-store-screenshots.swift

# Play icon + feature graphic
swift scripts/generate-play-graphics.swift

# Legal pages (privacy / terms / support, 5 locales)
npm run legal:build

# Paste-ready text files
npm run store:submission
```

All screenshot/graphic copy comes from `store/metadata/<locale>.json` or the
brand scripts; no retired working names remain in the generated assets.

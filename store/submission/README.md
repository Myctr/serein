# Duskfern Store Submission Pack

Everything needed to fill App Store Connect and Google Play Console for
Duskfern 1.0.0.

## Release identity

| Field | Value |
| --- | --- |
| App name | **Duskfern** |
| iOS bundle ID | `com.myctrdev.duskfern` |
| Android package | `com.myctrdev.duskfern` |
| Version / build | `1.0.0` / iOS build `1` / Android `versionCode 1` |
| URL scheme | `duskfern` |
| Business model | Paid app, one-time purchase, **no IAP or subscriptions** |
| Recommended price | US$3.99 (€3.99 / equivalent local price point) |
| Primary category | Health & Fitness |
| Secondary category | Lifestyle (App Store only) |
| Age rating | 4+ (App Store) / Everyone (Google Play expected) |
| Privacy summary | Data Not Collected / No data collected or shared |
| App Review contact | myctrdev@gmail.com (add your name and phone in App Store Connect) |

## Live URLs

| Purpose | URL |
| --- | --- |
| Marketing / legal landing | https://myctr.github.io/duskfern/ |
| Privacy policy (English) | https://myctr.github.io/duskfern/en/privacy/ |
| Terms / EULA (English) | https://myctr.github.io/duskfern/en/terms/ |
| Support (English) | https://myctr.github.io/duskfern/en/support/ |
| Source repository | https://github.com/Myctr/duskfern |

Locales: `en`, `tr`, `de`, `fr`, `ar` — privacy, terms, and support pages exist
for each locale under `https://myctr.github.io/duskfern/<locale>/...`.

## Files in this pack

```text
store/submission/
  README.md                  this index
  APP_STORE_CONNECT.md       App Store Connect field-by-field guide
  GOOGLE_PLAY_CONSOLE.md     Google Play Console field-by-field guide
  APP_PRIVACY.md             Apple App Privacy answers
  DATA_SAFETY.md             Google Play Data safety answers
  AGE_RATINGS.md             Apple age rating + Google Play content rating
  REVIEW_NOTES.txt           paste into App Review Information
  SCREENSHOTS.md             screenshot/graphic mapping and sizes
  app-store/<locale>/        paste-ready App Store text files
  google-play/<locale>/      paste-ready Google Play text files
```

Generated store assets live in:

```text
store/screenshots/ios/iphone-6.9/<locale>/      1320 × 2868 (required)
store/screenshots/ios/iphone-dynamic-island/<locale>/  1206 × 2622 (optional)
store/screenshots/ios/ipad-13/<locale>/         2064 × 2752 (required, iPad)
store/screenshots/android/<locale>/             1080 × 1920 (phone)
store/graphics/play-icon-512.png                512 × 512
store/graphics/play-feature-graphic-1024x500.jpg  1024 × 500
```

## Recommended order

### App Store Connect

1. Create the app record: name **Duskfern**, iOS bundle ID
   `com.myctrdev.duskfern`, primary language English (U.S.).
2. Complete Paid Applications agreement, tax, and banking.
3. Fill App Information, Pricing, App Privacy, and Age Rating from this pack.
4. Paste version metadata per language from `app-store/<locale>/`.
5. Upload screenshots from `store/screenshots/ios/`.
6. Select the uploaded 1.0.0 build, paste `REVIEW_NOTES.txt`, submit.

### Google Play Console

1. Create the app: name **Duskfern**, default language English (US) (`en-US`),
   package `com.myctrdev.duskfern`, app (not game), **paid**.
2. Complete the payments/merchant profile for paid apps.
3. Fill App content: privacy policy, app access, ads, content rating, target
   audience, data safety, and the remaining declarations.
4. Fill Store listing per language from `google-play/<locale>/`, upload the
   Play icon, feature graphic, and Android screenshots.
5. Set price, countries, upload the production AAB to Internal testing, test,
   then release to production.

## Notes

- Do not create any in-app products or subscriptions in either console.
- The app icons come from the build; Google Play additionally needs the 512 px
  icon and 1024 × 500 feature graphic in `store/graphics/`.
- Regenerate text files after editing metadata:

```bash
npm run store:submission
```

- Regenerate graphics after changing branding or screenshot copy:

```bash
swift scripts/generate-play-graphics.swift
swift scripts/generate-store-screenshots.swift
npm run legal:build
```

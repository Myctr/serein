# Google Play Console — Duskfern 1.0.0

Paste-ready text files are in `store/submission/google-play/<locale>/`.
Duskfern is a **paid app** with **no in-app products**.

> A paid Google Play app requires a Google Payments merchant account. Complete
> the payments profile before setting the price. Do not create any in-app
> products or subscriptions.

## 1. Create the app

**All apps → Create app**

| Field | Value |
| --- | --- |
| App name | `Duskfern` |
| Default language | English (United States) — `en-US` |
| App or game | App |
| Free or paid | **Paid** |
| Declarations | Confirm the app is not primarily child-directed; accept Play policies |

After creation, the package name must be `com.myctrdev.duskfern` when the first
AAB is uploaded. If you already built only for iOS, also run the Android
production build (`eas build --platform android --profile production`) to get
an `.aab`.

## 2. App content (Dashboard → Policy → App content)

Complete every declaration. Detailed answers are in `DATA_SAFETY.md` and
`AGE_RATINGS.md`.

| Declaration | Answer |
| --- | --- |
| Privacy policy | `https://myctr.github.io/duskfern/en/privacy/` |
| App access | All functionality is available without special access / no login |
| Ads | No, the app does not contain ads |
| Content rating | See `AGE_RATINGS.md` → category **Utility, productivity, communication, or other**; all content answers **No**; expected **Everyone / 3+** |
| Target audience | **13–17 and 18+**; not designed for children (do not select under 13) |
| Government apps | No |
| Financial features | None of the above |
| Health | No medical/health features; no health data access (general wellness noise app, not a medical device) |
| Data safety | **No data collected, no data shared** — see `DATA_SAFETY.md` |
| News | No |
| COVID-19 contact tracing | No |
| Advertising ID | No |
| Photo/video permissions | None; app requests no camera, microphone, contacts, or location |

If Play Console shows a different label for the Health section, choose the
option that states the app is **not a medical device** and does **not** access
health data. The app only plays local audio and stores preferences on-device.

## 3. Store listing (Grow → Store presence → Main store listing)

### Default (English — en-US)

| Field | Source |
| --- | --- |
| App name | `google-play/en/01-title.txt` → `Duskfern` |
| Short description (80 max) | `google-play/en/02-short-description.txt` |
| Full description (4000 max) | `google-play/en/03-full-description.txt` |
| App icon (512 × 512) | `store/graphics/play-icon-512.png` |
| Feature graphic (1024 × 500) | `store/graphics/play-feature-graphic-1024x500.jpg` |
| Phone screenshots (2–8) | `store/screenshots/android/en/` in order: `library.jpg`, `player.jpg`, `privacy.jpg` |
| Tablet screenshots | Optional; skip unless you generate 7"/10" captures |
| Video | None |
| Website | `https://myctr.github.io/duskfern/` |
| Email | `myctrdev@gmail.com` |

### Add translations

In **Main store listing → Manage translations**, add:

| Play language | Text folder | Android screenshots folder |
| --- | --- | --- |
| Turkish (`tr-TR`) | `google-play/tr/` | `store/screenshots/android/tr/` |
| German (`de-DE`) | `google-play/de/` | `store/screenshots/android/de/` |
| French (`fr-FR`) | `google-play/fr/` | `store/screenshots/android/fr/` |
| Arabic (`ar`) | `google-play/ar/` | `store/screenshots/android/ar/` |

For each translation paste:

- `01-title.txt` → App name
- `02-short-description.txt` → Short description
- `03-full-description.txt` → Full description
- `04-release-notes.txt` → Release notes (also used when creating a release)

Use the same 512 px icon and 1024 × 500 feature graphic for every language. The
graphic contains English brand copy only; that is acceptable, or regenerate a
localized feature graphic if preferred.

## 4. Store settings (Grow → Store presence → Store settings)

| Field | Value |
| --- | --- |
| App category | **Health & Fitness** |
| Tags (if offered) | Sleep, Relaxation, Focus, Wellness (choose up to the allowed limit) |
| Contact email | myctrdev@gmail.com |
| Website | https://myctr.github.io/duskfern/ |
| Phone | Optional |

## 5. Pricing and distribution

**Monetize → Products → App pricing** / **Pricing & distribution**

- This is a **paid app**: confirm the price is active (target US$3.99;
  choose the equivalent local price in your merchant/pricing setup).
- Countries/regions: all countries (or your preferred list).
- Do **not** create in-app products or subscriptions.
- Google Play paid apps cannot be switched to free later; confirm the price
  before rollout.

## 6. Release

1. Upload the production **AAB** (package `com.myctrdev.duskfern`, versionCode
   1) to **Testing → Internal testing**.
2. Add your tester email and install from the opt-in link on an Android device.
3. Verify launch, playback, timer, favorites, dark mode, Arabic RTL, and offline
   playback.
4. Create a **Production** release, add the localized release notes from
   `google-play/<locale>/04-release-notes.txt`, review warnings, and roll out.
5. Complete any remaining **Dashboard** setup tasks before sending for review.

## 7. Quick checklist

- [ ] Merchant/payments profile active for paid apps
- [ ] App created as Paid with package `com.myctrdev.duskfern`
- [ ] App content: privacy URL, app access (no login), ads (No)
- [ ] Content rating completed → Everyone / 3+
- [ ] Target audience: 13–17 + 18+ (not under 13)
- [ ] Data safety: no data collected, no data shared
- [ ] Default listing + tr/de/fr/ar translations pasted
- [ ] 512 px icon, 1024 × 500 feature graphic, 3 phone screenshots per locale
- [ ] Paid price set; no in-app products
- [ ] Internal testing passed on Android device
- [ ] Production release rolled out

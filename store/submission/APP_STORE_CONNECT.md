# App Store Connect — Duskfern 1.0.0

Paste-ready text files are in `store/submission/app-store/<locale>/`.
Do not create any in-app purchases or subscriptions.

## 1. Create the app record

**Apps → + → New App**

| Field | Value |
| --- | --- |
| Platform | iOS |
| App name | `Duskfern` (copy from `app-store/en/01-name.txt`) |
| Primary language | English (U.S.) |
| Bundle ID | `com.myctrdev.duskfern` |
| SKU | `duskfern-ios-001` (or any unique internal SKU) |
| User Access | Full Access |

If App Store Connect says the name is in use, re-check `Duskfern` availability
before changing anything else. Searches on 2026-12-31 found no existing
Duskfern app on the App Store or Google Play.

## 2. Agreements, tax, banking

**Business → Agreements, Tax, and Banking**

- Complete the **Paid Applications Agreement** (not Free Apps).
- Complete tax and banking information.
- Wait until the Paid Applications agreement shows **Active** before pricing or
  submitting.

## 3. App Information

**General → App Information**

| Field | Value |
| --- | --- |
| Name | `Duskfern` (all localizations) |
| Subtitle | Per locale: `app-store/<locale>/02-subtitle.txt` |
| Primary category | **Health & Fitness** |
| Secondary category | **Lifestyle** |
| Content rights | **No**, it does not contain third-party content |
| Age rating | **4+** (see `AGE_RATINGS.md`) |
| Made for Kids / Kids Category | No |
| Routing app coverage | No |

Localized subtitles:

| Locale | Language in App Store Connect | Subtitle file |
| --- | --- | --- |
| en | English (U.S.) | `app-store/en/02-subtitle.txt` |
| tr | Turkish | `app-store/tr/02-subtitle.txt` |
| de | German | `app-store/de/02-subtitle.txt` |
| fr | French | `app-store/fr/02-subtitle.txt` |
| ar | Arabic | `app-store/ar/02-subtitle.txt` |

## 4. Pricing and Availability

**Pricing and Availability**

- **Price Schedule:** Paid app, choose the **US$3.99** price tier (or the
  equivalent local price point; target €3.99 for the Eurozone if available).
- If the tier list does not show $3.99 directly, choose the closest available
  paid price point and set local prices to approximately $3.99 / €3.99.
- **Availability:** All countries and regions (or your preferred list).
- **App Distribution Methods:** App Store.
- Do **not** create In-App Purchases or Auto-Renewable Subscriptions.
- Release method: **Manually release this version** is recommended.

## 5. App Privacy

**App Privacy → Data Collection**

Use the answers in `APP_PRIVACY.md`. Summary:

- **Data Not Collected** — answer **No** to “Do you or your third-party partners
  collect data from this app?”
- No tracking, no Advertising Identifier, no ATT prompt, no analytics/crash SDKs.
- Privacy Policy URL: `https://myctr.github.io/duskfern/en/privacy/`

## 6. Version 1.0.0 — Prepare for Submission

### 6.1 Screenshots

Upload in this order for each localized listing. Required sets:

1. **iPhone 6.9" Display** — `store/screenshots/ios/iphone-6.9/<locale>/`
   - `library.jpg` (1)
   - `player.jpg` (2)
   - `privacy.jpg` (3)
2. **iPad 13" Display** — `store/screenshots/ios/ipad-13/<locale>/`
   - `library.jpg`, `player.jpg`, `privacy.jpg`

Optional extra iPhone size (if App Store Connect shows this slot):

- **iPhone 6.2"/6.3" Display** — `store/screenshots/ios/iphone-dynamic-island/<locale>/`

Do not mix locales in one set. Use the delete/upload controls in App Store
Connect to reorder if needed; keep library → player → privacy.

### 6.2 Localized listing fields

For each locale, add a localization in the version page and paste:

| App Store Connect field | File |
| --- | --- |
| Promotional Text (170 max) | `app-store/<locale>/03-promotional-text.txt` |
| Description (4000 max) | `app-store/<locale>/04-description.txt` |
| Keywords (100 max, comma-separated) | `app-store/<locale>/05-keywords.txt` |
| Support URL | `app-store/<locale>/07-support-url.txt` |
| Marketing URL | `app-store/<locale>/08-marketing-url.txt` |
| What’s New (release notes) | `app-store/<locale>/06-release-notes.txt` |

Privacy Policy URL (shared): `app-store/en/09-privacy-policy-url.txt`
= `https://myctr.github.io/duskfern/en/privacy/`

Language mapping:

| Locale | App Store Connect localization |
| --- | --- |
| en | English (U.S.) |
| tr | Turkish |
| de | German |
| fr | French |
| ar | Arabic |

URLs by locale:

| Locale | Support URL | Marketing URL | Privacy Policy URL |
| --- | --- | --- | --- |
| en | https://myctr.github.io/duskfern/en/support/ | https://myctr.github.io/duskfern/ | https://myctr.github.io/duskfern/en/privacy/ |
| tr | https://myctr.github.io/duskfern/tr/support/ | https://myctr.github.io/duskfern/ | https://myctr.github.io/duskfern/tr/privacy/ |
| de | https://myctr.github.io/duskfern/de/support/ | https://myctr.github.io/duskfern/ | https://myctr.github.io/duskfern/de/privacy/ |
| fr | https://myctr.github.io/duskfern/fr/support/ | https://myctr.github.io/duskfern/ | https://myctr.github.io/duskfern/fr/privacy/ |
| ar | https://myctr.github.io/duskfern/ar/support/ | https://myctr.github.io/duskfern/ | https://myctr.github.io/duskfern/ar/privacy/ |

The privacy policy URL is one field per app; use the English page. The legal
site is also available in each locale from the marketing URL.

### 6.3 Build

- Select the uploaded **1.0.0 (Build 1)** build for bundle ID
  `com.myctrdev.duskfern`.
- App icon is included in the build; no separate icon upload is required for
  iOS (App Store uses the 1024 px icon from the build).
- App Previews: none.

### 6.4 App Review Information

**App Review Information → Sign-in required:** leave **unchecked** / No.

| Field | Value |
| --- | --- |
| First name | Muhammed Yasin |
| Last name | ÇOTUR |
| Phone number | Your phone number (required) |
| Email | myctrdev@gmail.com |
| Demo account | Not needed — leave blank |
| Notes | Paste `store/submission/REVIEW_NOTES.txt` |

Paste the full contents of `REVIEW_NOTES.txt` into the **Notes** box. It explains
the paid model, no login, core flow, privacy, and licensing.

### 6.5 Export compliance

`ITSAppUsesNonExemptEncryption` is already set to `false` in the app config, so
the build should show **No** for non-exempt encryption. If asked, answer that
Duskfern uses no custom or non-exempt encryption.

### 6.6 Release

- Recommended: **Manually release this version** after approval.
- Submit for review.
- After approval, release manually and verify the product page in all five
  languages.

## 7. Quick checklist

- [ ] Paid Applications Agreement active; tax and banking complete
- [ ] App record: `Duskfern` / `com.myctrdev.duskfern`
- [ ] Price: US$3.99 paid app; no IAP/subscriptions created
- [ ] Primary Health & Fitness; secondary Lifestyle
- [ ] App Privacy: Data Not Collected
- [ ] Age rating: 4+
- [ ] App Information: Content rights No
- [ ] English + Turkish + German + French + Arabic localizations pasted
- [ ] iPhone 6.9" and iPad 13" screenshots uploaded per locale
- [ ] Build 1.0.0 (1) selected
- [ ] Review notes pasted; no demo account needed
- [ ] Submitted for review

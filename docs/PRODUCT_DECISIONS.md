# Duskfern — Product Decisions

## Identity

| Decision | Value |
| --- | --- |
| Product name | **Duskfern** |
| Tagline | *Calm sounds for sleep, focus, and everything between.* |
| iOS bundle identifier | `com.myctrdev.duskfern` |
| Android package | `com.myctrdev.duskfern` |
| URL scheme | `duskfern` |
| License | MIT |
| Target platforms | iOS and Android (Expo managed) |

### Name change

App Store Connect rejected the initial working name during App Record Creation
because it was already in use. **Duskfern** was selected after checking the App
Store, Google Play, and general web search; no existing app named Duskfern was
found on either store as of 2026-12-31. The name, slug, scheme, bundle
identifiers, storage prefixes, local module names, legal pages, store metadata,
URLs, and screenshots were updated together. Re-check availability when creating
the store records, since names can be registered at any time.

## Business model

- **Paid app**: one-time purchase, no subscriptions, no credits, no IAP.
- **No accounts**, no login, no cloud backend.
- **No ads**, no tracking, no ATT prompt.
- Local-only preferences and favorites.
- Suggested launch price: **$3.99 / €3.99** (final price sits with the owner).

## Experience principles

1. Sound first: open the app and play immediately.
2. Calm over clever: low-contrast surfaces, generous spacing, no noisy motion.
3. Offline by default: everything works without a network connection.
4. Modern and accessible: dark mode, large touch targets, VoiceOver/TalkBack,
   and RTL support.
5. Open by default: source code, roadmap, and attribution are public.

## Audio & content

- 9 launch modes: White Noise, Pink Noise, Rain, Ocean, Waterfall, Waves, Fan,
  Underwater, Train.
- Every shipped recording must have a documented license compatible with
  store distribution and the MIT-licensed repository. Unlicensed recordings are
  replaced before release.

## Out of scope for 1.0

- Subscriptions, credits, or any in-app purchase.
- Accounts, sync, or cloud storage.
- Social features, user uploads, ads, or analytics.

## Launch store metadata

- Suggested primary category: **Health & Fitness**; secondary: **Lifestyle**.
- Age rating: **4+** (no objectionable content, no user-generated content, no
  unrestricted web access, no AI chatbot).
- Privacy: **Data Not Collected**.
- Content rights: no third-party content.
- Review notes: no login required; no ads or tracking; offline audio.

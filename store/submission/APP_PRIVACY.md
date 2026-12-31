# Apple App Privacy — Duskfern

Use these answers in **App Store Connect → App Privacy**.

## Short answer

- **Data Collection:** **Data Not Collected**
- **Tracking:** No
- **Third-party partners:** None
- **Privacy Policy URL:** `https://myctr.github.io/duskfern/en/privacy/`

## Walkthrough

1. Open **App Privacy → Get Started** (or edit the privacy policy section).
2. **“Do you or your third-party partners collect data from this app?”**
   → **No**.
3. Confirm the summary shows **Data Not Collected**:
   - Data Used to Track You: none
   - Data Linked to You: none
   - Data Not Linked to You: none
4. Set the Privacy Policy URL to
   `https://myctr.github.io/duskfern/en/privacy/`.
5. Publish/save the App Privacy section.

## Why this is accurate

Under Apple’s definition, “collect” means transmitting data off the device in a
way that allows access beyond the real-time app service. Duskfern:

- has no account, login, backend, or server;
- uses no analytics, crash-reporting, advertising, or attribution SDKs;
- has no App Tracking Transparency prompt and no advertising identifier access;
- stores language, theme, volume, fade-out, selected sound, favorites, and
  recent sounds only in local app storage (`AsyncStorage`) on the device;
- does not transmit preferences, audio usage, or identifiers off the device.

Uninstalling the app removes the locally stored preferences. Because no data is
collected, there is no developer-side data access or deletion request process.

## App Privacy details for the listing

| Item | Value |
| --- | --- |
| Data Not Collected | Yes |
| Data Used to Track You | None |
| Data Linked to You | None |
| Data Not Linked to You | None |
| Privacy Policy URL | `https://myctr.github.io/duskfern/en/privacy/` |
| Tracking permission prompt (ATT) | Not used |
| Third-party advertising | None |
| Third-party analytics | None |

If App Review asks for clarification, the text in
`store/submission/REVIEW_NOTES.txt` explains the on-device-only storage.

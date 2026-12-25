# VocaPhone (read for /power-local-llm/vocaphone-review)

## 1. Not said up front
- The iPhone app has no App Store release; public TestFlight beta (iOS 17+) or source build | https://vocaphone.vocahq.com/ | read 2026-12-26
- A TestFlight build expires after 90 days and the beta has a tester limit | https://github.com/VocaHQ/vocaphone (README, Quick start, iOS) | read 2026-12-26
- iOS keyboard extensions have no microphone entitlement; recording happens in the containing app (Quick Dictation keeps it ready 10 or 20 minutes or until closed) | https://github.com/VocaHQ/vocaphone (README, How it works) | read 2026-12-26
- Android 13 or newer; F-Droid build has Whisper models only | https://vocaphone.vocahq.com/android/ | read 2026-12-26
- A separate VocaPhoneX APK dictates through an accessibility service and needs display-over-other-apps access | https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12 | read 2026-12-26
## 2. Known problems (user reports, open on 2026-12-26)
- Screen turns off during long dictation and the dictation is lost | https://github.com/VocaHQ/vocaphone/issues/403 (opened 2026-10-10) | read 2026-12-26
- Text from the floating microphone not inserted into WhatsApp | https://github.com/VocaHQ/vocaphone/issues/476 (opened 2026-11-25) | read 2026-12-26
- Banking app stays blocked after granting VocaPhoneX accessibility permission (Android 17, VocaPhoneX 0.2.11) | https://github.com/VocaHQ/vocaphone/issues/525 (opened 2026-12-04) | read 2026-12-26
## 3. Reasons for care
- Privacy page: Android keyboard reads up to 200 characters before and 8 after the cursor (1,000 either side once for spelling, default on), never in password, PIN or private fields; README says it does not read surrounding field contents; difference not resolved | https://vocaphone.vocahq.com/privacy/ and README | read 2026-12-26
- Optional gateway: audio goes to the gateway the user sets, not on-device | https://vocaphone.vocahq.com/privacy/ | read 2026-12-26
- Optional usage reporting in Play builds, off by default, to a self-hosted Aptabase at telemetry.vocahq.com; compiled out of F-Droid | https://vocaphone.vocahq.com/privacy/ | read 2026-12-26
- Licence AGPL-3.0 | https://github.com/VocaHQ/vocaphone | read 2026-12-26
- No company address or country on the site or privacy page (HQ flag unset) | https://vocaphone.vocahq.com/privacy/ | read 2026-12-26
## 4. Alternatives (and when each is better)
- FUTO Voice Input (Android add-on for other keyboards), Dictate Keyboard (Android, paid, cloud by default), VocaMac and VocaLinux (same maker, desktop) | our directory entries | read 2026-12-26
## 5. What our page adds
- iPhone beta limits, accessibility build caveat, data flow and open reports in one place.

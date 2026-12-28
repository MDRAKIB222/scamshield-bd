# Changelog

All notable changes to ScamShield BD are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and versions follow [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-28

First public release as a maintained open-source project.

### Added

- On-device scam-message checker for SMS, WhatsApp, Facebook and email
  messages in Bangla script, Banglish and English.
- Multinomial Naive Bayes classifier implemented from scratch in vanilla
  JavaScript, trained live in the browser on 360 labelled messages
  (40 hand-written templates expanded with amount variants).
- URL-forensics layer: look-alike brand domains, suspicious TLDs, link
  shorteners, raw-IP links and credential-harvesting paths.
- Red-flag explanations in Bangla and English, with risky phrases
  highlighted and a safe next step (bKash 16247 / Nagad 16167).
- Current-scam warning banner, updated as circulating patterns change
  (including the "switch a paused bKash service back on" caller scam).
- Live 5-fold cross-validation on the page, with an honest note that the
  template-based score is optimistic and not a real-world accuracy claim.
- Fully private and offline after first load: no server, no tracking, no
  external requests.
- Project documentation: README, CONTRIBUTING, SECURITY and MIT LICENSE.

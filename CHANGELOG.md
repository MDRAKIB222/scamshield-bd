# Changelog

All notable changes to ScamShield BD are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and versions follow [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-12-28

Detection fixes from an independent code review, with regression tests.

### Fixed

- A PIN/OTP request can no longer be capped to "legitimate" by adding a
  safety phrase ("do not share this with anyone") to the same message;
  secret requests now floor the risk score, while genuine OTP alerts
  (safety wording, no request) stay low.
- Official domains with `www.` (e.g. `www.bkash.com`) are no longer
  flagged as look-alike brand domains.
- Link-shortener matching is whole-hostname only (`microsoft.com` no
  longer matches `t.co`).
- Word-boundary matching: "won't" is not "won" (prize bait), and Bangla
  বন্ধু (friend) is not বন্ধ (closed/blocked).
- Amounts such as `1,340.50` are no longer counted as links.
- "Money sent by mistake, send it back" traps (English and Banglish)
  are now detected as at least suspicious.

### Changed

- Low-risk verdict wording is now "No warning signs found — still
  verify" instead of "Looks legitimate".
- Removed the ~100% cross-validation accuracy display: the 396 training
  rows are variants of 44 hand-written templates, so that score measured
  template regularity, not real-world accuracy. No real-world accuracy
  is claimed.
- Dataset is now 44 templates (22 scam / 22 legitimate) generating 396
  messages, adding wrong-send scam patterns and everyday legitimate
  messages.

### Added

- Regression tests (`tests/regression.test.js`) covering the cases
  above, run by GitHub Actions CI on every push.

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

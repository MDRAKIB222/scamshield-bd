# ScamShield BD

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/Live%20demo-GitHub%20Pages-blue)](https://mdrakib222.github.io/scamshield-bd/)
[![No tracking](https://img.shields.io/badge/Tracking-none-green)](#privacy)

**Is that bKash message real — or a trap?**

ScamShield BD checks an SMS, WhatsApp, Facebook or email message and tells you — in Bangla and English — whether it looks like a mobile-banking scam, and exactly why. It runs entirely in your browser: nothing you paste is uploaded anywhere.

**Live demo:** https://mdrakib222.github.io/scamshield-bd/

Built by Md Rakib Al Mahmud, a student in Bangladesh. The project started at ForgeHacks December 2026 (AI + Cybersecurity track) as a prototype and is kept public as a free community safety tool. It is a small, early-stage project — useful as a first check, not a substitute for verifying in the official app.

## The problem

Mobile banking (bKash, Nagad, Rocket) is how Bangladesh moves money — including students and families with no bank account. Scammers exploit that trust with fake account-blocked alerts, lottery/prize traps, OTP theft, scholarship and job fraud, and look-alike phishing links. Victims often realise only after the money is gone, and most safety advice is in English, while the scams arrive in Bangla and Banglish (Bangla written in Latin letters).

## Features

1. **Paste any message** — Bangla script, Banglish or English — or tap a built-in sample.
2. **Instant verdict** — a scam-risk score (0–100) with a plain-language label: *Likely SCAM*, *Suspicious*, or *No warning signs found — still verify*.
3. **Explained, not a black box** — risky phrases are highlighted in the message, each red flag is explained in Bangla and English, and every link in the message is inspected.
4. **Safe next step** — clear guidance such as: never share your PIN/OTP; call bKash **16247** / Nagad **16167** yourself to verify.
5. **Current-scam warning banner** — the page carries a warning about the scam pattern circulating right now (for example, callers offering to "switch a paused bKash service back on" in exchange for a code, OTP or PIN).
6. **Private and offline** — the classifier trains and runs on your device. After the first load it works with no connection, and no message ever leaves the browser.

## How it works

ScamShield BD is a single self-contained `index.html` (about 27 KB) with no frameworks, no external requests and no tracking. Three layers are fused into one risk score:

- **Multinomial Naive Bayes text classifier**, implemented from scratch in vanilla JavaScript and trained live in the browser. The tokenizer handles Bangla script (U+0980–U+09FF), Latin/Banglish words and numbers, so spelling variations still match learned patterns.
- **URL forensics** — look-alike brand domains (`nagad-bonus.top`, `bkash-secure.xyz`), suspicious TLDs, link shorteners, raw-IP links, hyphen-stuffed domains and credential-harvesting paths raise the risk.
- **Red-flag rules** for high-precision signals: PIN/OTP requests, prize bait, artificial urgency, pay-first demands and secrecy pressure.

## Dataset

The training set is generated in the browser from **44 hand-written message templates** (22 scam, 22 legitimate). Each template is repeated 9 times with amounts drawn from a set of 8 values (and brands/links varied where a template uses them), giving **396 generated messages** (198 scam / 198 legitimate) — these are template variants, not 396 distinct real messages. The templates cover Bangladeshi scam patterns — fake bKash/Nagad alerts, prize bait, OTP theft, pay-first job/loan traps, parcel and utility-bill fraud — against real transaction SMS, OTP safety notices and everyday student messages. A sample of the dataset is shown on the page itself, and the full templates are readable in `index.html`.

## Evaluation — honestly

There is **no real-world accuracy claim**. The 396 training rows are variants generated from 44 templates, so near-duplicates would appear on both sides of any train/test split — a cross-validation score on this data (it computed to ~100% when it was shown) would measure template regularity, not performance on real messages, so it is no longer displayed. Real messages are messier, scammers reword constantly, and a determined scammer can evade a word-pattern model. What does exist is a regression test suite (`tests/regression.test.js`, run in CI) covering known failure cases found in review — for example a PIN request hidden behind a "do not share" phrase, the official `www.bkash.com` domain, and Bangla বন্ধু (friend) vs বন্ধ (closed). Growing the dataset with real, anonymised, consent-based reported scams is the top roadmap item.

## Privacy

- No server, no accounts, no analytics, no cookies, no external requests.
- Messages you paste are analysed locally and never transmitted or stored.
- Works offline after first load.

## Run locally

Open `index.html` in any browser. That is all — there is no build step and no dependency to install.

```bash
git clone https://github.com/MDRAKIB222/scamshield-bd.git
cd scamshield-bd
# then open index.html in your browser
```

## Tests

```bash
node tests/regression.test.js
```

The tests load the real scoring logic from `index.html` and check known scam/legitimate messages. GitHub Actions runs them on every push.

## Roadmap

- Grow the dataset with anonymised, community-reported scam messages (with consent — see [CONTRIBUTING.md](CONTRIBUTING.md)).
- Screenshot/OCR input so users can check message images.
- Browser-extension and Facebook-page bot versions for one-tap checking.
- Scam-awareness sessions with campus clubs using the sample library.
- Keep the current-scam warning banner updated as patterns change.

## Contributing

Reports of new scam patterns are the most valuable contribution. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first — in particular, **never include personal data** (real phone numbers, account numbers, PINs, OTPs or names) in an issue or pull request.

## Security

Found a problem with the tool itself? See [SECURITY.md](SECURITY.md).

## Disclaimer

ScamShield BD is a safety aid, not a guarantee. A "no warning signs found" verdict does not prove a message is genuine, and a "likely scam" verdict is a warning, not proof of fraud. When in doubt, verify inside the official app or call bKash **16247** / Nagad **16167** yourself. Never share your PIN or OTP with anyone — no bank, agent or official will ever ask for them.

## License

[MIT](LICENSE) © Md Rakib Al Mahmud

# 🛡️ ScamShield BD

**Is that bKash message real — or a trap?**

ScamShield BD is an on-device AI that checks any SMS / WhatsApp / Facebook message and tells you — in Bangla and English — whether it looks like a mobile-banking scam, and exactly why.

**Live demo:** https://mdrakib222.github.io/scamshield-bd/

Built solo by a student in Rajshahi, Bangladesh for **ForgeHacks December 2026** (AI + Cybersecurity track).

## The problem

Mobile banking (bKash, Nagad, Rocket) is how Bangladesh moves money — including students and families with no bank account. Scammers exploit that trust with fake account-blocked alerts, lottery/prize traps, OTP theft, scholarship and job fraud, and look-alike phishing links. Victims often realise only after the money is gone, and most safety advice is in English, while the scams arrive in Bangla and Banglish.

## What it does

1. **Paste any message** (Bangla script, Banglish or English) or tap a sample.
2. **AI verdict in milliseconds** — a scam-risk score with a plain-language label.
3. **Explained, not a black box** — risky phrases are highlighted in the message, each red flag is explained in Bangla + English, and every link is inspected.
4. **Safe next step** — e.g. never share PIN/OTP, call bKash 16247 / Nagad 16167 yourself to verify.
5. **100% private** — the model trains and runs entirely in your browser. Nothing is uploaded; it works offline after first load.

## How the AI works

- **Multinomial Naive Bayes text classifier**, implemented from scratch in vanilla JavaScript and trained live in the browser on **360 labelled messages** (180 scam / 180 legitimate) curated from Bangladeshi scam patterns: fake bKash/Nagad alerts, prize bait, OTP theft, pay-first job/loan traps, parcel and utility-bill fraud — versus real transaction SMS, OTP safety notices, and everyday student messages.
- **Tokenizer** handles Bangla script (U+0980–U+09FF), Latin/Banglish and numbers, so spelling variations still match learned patterns.
- **URL forensics** layer: look-alike brand domains (`nagad-bonus.top`), suspicious TLDs, link shorteners, raw-IP links and hyphen-stuffed domains.
- **Red-flag rule layer** for high-precision signals (PIN/OTP requests, prize bait, urgency, pay-first, secrecy), fused with the model probability into one risk score.
- **Honest evaluation:** 5-fold cross-validation is computed live on the page. On this curated template-based dataset it reports ~100%, which is optimistic — real-world messages are messier. The dataset and code are open so anyone can test harder examples; improving it with real (anonymised) reported scams is the top roadmap item.

## Tech

- Single self-contained `index.html` (~27 KB), no frameworks, no external requests, no tracking.
- Vanilla JS ML (Naive Bayes + cross-validation), CSS gauge UI, mobile-first.
- Hosted on GitHub Pages.

## Run locally

Open `index.html` in any browser. That's it.

## Roadmap

- Grow the dataset with anonymised, community-reported scam messages (with consent).
- Add a screenshot/OCR input so users can check message images.
- Browser-extension and Facebook-page bot versions for one-tap checking.
- Partner with campus clubs for scam-awareness sessions using the sample library.

## Disclaimer

ScamShield BD is a safety aid, not a guarantee. When in doubt, verify inside the official app or call bKash **16247** / Nagad **16167**. Never share your PIN or OTP with anyone.

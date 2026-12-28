# Contributing to ScamShield BD

Thank you for helping protect people in Bangladesh from mobile-banking scams.
The most valuable contribution is a **new scam pattern** the tool does not
catch yet, or a **legitimate message** it wrongly flags.

## Reporting a scam pattern safely

Open a GitHub issue and include:

1. The message text, **with all personal data removed or replaced**:
   - Replace real phone numbers with `01XXXXXXXXX`.
   - Replace account numbers, transaction IDs and names with `XXXX`.
   - **Never** post a real PIN, OTP, password or national ID number — not
     yours, not anyone else's. If a message contains one, delete it before
     posting.
2. Which service it pretended to be (bKash, Nagad, Rocket, a bank, a job, …).
3. The language: Bangla script, Banglish or English.
4. What ScamShield BD currently says about it (score and label), if you
   checked it on the live demo.

Only share messages you received yourself or have permission to share, and
only in anonymised form. Anonymised patterns may be added to the training
templates in `index.html`.

## Reporting a false alarm

If a genuine message is flagged as a scam, open an issue with the same
anonymisation rules above and note who really sent it (for example, an
official bKash transaction SMS).

## Code contributions

- The whole tool is one self-contained `index.html` with no build step and
  no dependencies. Please keep it that way: no frameworks, no external
  requests, no tracking, and it must keep working offline.
- Keep explanations bilingual (Bangla + English) and in plain language.
- Do not weaken the privacy guarantee: pasted messages must never be
  transmitted or stored.
- Test your change by opening `index.html` in a browser and checking the
  built-in samples plus your new example before opening a pull request.
- Describe in the pull request what changed and which messages it affects.

## What not to contribute

- Real personal data of any kind (see above).
- Links to live phishing sites. Describe the domain pattern instead, for
  example `bkash-verify.example` — do not post a working scam link.
- Anything that helps scammers write more convincing messages. This project
  documents scam patterns only to detect and warn against them.

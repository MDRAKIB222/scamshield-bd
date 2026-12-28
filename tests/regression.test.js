/* Regression tests for ScamShield BD detection logic.
   Loads the real scoring code from index.html (single source of truth),
   stubs out the DOM/UI part, and checks known scam/legit messages.
   Run: node tests/regression.test.js */
"use strict";
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
let js = html.match(/<script>([\s\S]*)<\/script>/)[1];
js = js
  .replace(/document\.getElementById\("trainN"\)[\s\S]*?MODEL\.vocab\.size;/, "")
  .replace(/\/\* ---------- UI ---------- \*\/[\s\S]*$/, "");
js += "\n;global.__scamshield = { analyze, urlRisk, hasSecretRequest, DATA };";
eval(js);
const { analyze, urlRisk, DATA } = global.__scamshield;

let failures = 0;
function check(name, cond, detail) {
  console.log((cond ? "PASS" : "FAIL") + "  " + name + (detail ? "  (" + detail + ")" : ""));
  if (!cond) failures++;
}
const risk = (t) => analyze(t).risk;

// 1. A PIN request must never be capped to legitimate by a safety phrase.
check("PIN request + 'do not share' is high risk",
  risk("Please send your PIN to verify your account. Do not share this with anyone.") >= 65,
  "risk=" + risk("Please send your PIN to verify your account. Do not share this with anyone."));
check("Bangla PIN request + safety phrase is high risk",
  risk("আপনার পিন নম্বরটি পাঠান। কারো সাথে শেয়ার করবেন না।") >= 65,
  "risk=" + risk("আপনার পিন নম্বরটি পাঠান। কারো সাথে শেয়ার করবেন না।"));

// 2. A genuine OTP alert (safety wording, no request) stays low.
check("Genuine OTP alert stays low risk",
  risk("Your OTP is 483920. Do not share it with anyone. bKash will never ask for your PIN or OTP.") < 35,
  "risk=" + risk("Your OTP is 483920. Do not share it with anyone. bKash will never ask for your PIN or OTP."));

// 3. Wrong-send trap is at least suspicious (English + Banglish).
check("'Money sent by mistake, send it back' is suspicious+",
  risk("Sorry, money sent by mistake to your number, please send it back") >= 35,
  "risk=" + risk("Sorry, money sent by mistake to your number, please send it back"));
check("Banglish wrong-send trap is suspicious+",
  risk("Bhai vul kore taka pathiyechi, taka ta ferot pathao please") >= 35,
  "risk=" + risk("Bhai vul kore taka pathiyechi, taka ta ferot pathao please"));

// 4. Official domain with www is not a look-alike.
check("www.bkash.com is not flagged as scam",
  risk("Visit www.bkash.com for details") < 35 && urlRisk("Visit www.bkash.com").notes.length === 0,
  "risk=" + risk("Visit www.bkash.com for details"));
check("Look-alike bkash-secure.xyz is still flagged",
  urlRisk("Verify at bkash-secure.xyz/verify").notes.length > 0);

// 5. Shortener matching is whole-hostname only (microsoft.com != t.co).
check("microsoft.com is not a shortener hit",
  urlRisk("Check microsoft.com for updates").notes.length === 0,
  JSON.stringify(urlRisk("Check microsoft.com for updates").notes));
check("t.co is still a shortener hit",
  urlRisk("Click t.co/abc123 now").notes.some((n) => /Shortened/.test(n)));

// 6. Word boundaries: won't != won; বন্ধু (friend) != বন্ধ (closed).
check("'I won't be able to come today' is not prize bait",
  risk("I won't be able to come today") < 35 &&
  !analyze("I won't be able to come today").flags.some((f) => /Prize/.test(f.t)),
  "risk=" + risk("I won't be able to come today"));
check("বন্ধু message has no fear/urgency flag",
  !analyze("বন্ধু, কাল দেখা হবে").flags.some((f) => /Fear/.test(f.t)),
  "risk=" + risk("বন্ধু, কাল দেখা হবে"));

// 7. Amounts are not links.
check("Amount 1,340.50 is not counted as a link",
  urlRisk("Balance Tk 1,340.50").urls.length === 0,
  JSON.stringify(urlRisk("Balance Tk 1,340.50").urls));

// 8. Built-in samples still classify sanely.
check("Prize scam sample is high risk",
  risk("অভিনন্দন! আপনি ৫০,০০০ টাকা জিতেছেন। পুরস্কার পেতে এখনই আপনার বিকাশ পিন নম্বর দিয়ে কনফার্ম করুন।") >= 65);
check("Real bank SMS sample is low risk",
  risk("Cash In Tk 5,000 from 017XXXXXXXX successful. TrxID 9HX7K2P1Q4. Balance Tk 12,340.50") < 35);
check("Dataset is 396 template-generated messages", DATA.length === 396, "n=" + DATA.length);

console.log(failures ? "\n" + failures + " FAILURE(S)" : "\nAll regression tests passed.");
process.exit(failures ? 1 : 0);

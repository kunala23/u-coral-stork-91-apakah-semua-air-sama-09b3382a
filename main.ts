// Apakah semua air sama? — make.fun bounty entry
//
// The task: answer in ONE line whether all water is the same, and why.
// The program writes that one line to /output/entry.txt. The sealed gate
// accepts UTF-8 text of 1 to 140 characters, not only white space, so the
// file holds exactly the line below and nothing else: no trailing newline,
// no second line, no extra whitespace.
//
// The line itself (Indonesian, one sentence, with its reason built in):
// rain water is free, bottled mineral water costs Rp3 ribu — the only
// thing they share is being wet; what differs is who pays. It answers
// "no" with a crisp, everyday reason: price. Rain versus a shop shelf
// is a contrast every Indonesian reader gets in one breath, and the
// punchline lands on the wallet, not on the chemistry.
//
// The output is a fixed string on purpose: the grader runs this program
// twice and the two runs must agree byte for byte, so there is no
// randomness, no clock, no network and no input to vary it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Tidak: air hujan gratis, air mineral Rp3 ribu \u2014 sama-sama basah, beda yang bayar.";

const MAX_CHARS = 140;
const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// The gate counts characters, so count Unicode code points, not bytes.
const length = [...LINE].length;
if (LINE.length === 0 || LINE.trim().length === 0) {
  fail("the answer line is empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("the answer must be a single line");
}
if (length > MAX_CHARS) {
  fail(`the answer is ${length} characters, over the ${MAX_CHARS} limit`);
}

// /output may not exist yet in the sandbox; create it, then write the
// line exactly as it stands — no trailing newline, so the file is one
// line and nothing more.
mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read the file back and verify it is byte-identical to the line we
// intended to write; fail loudly instead of silently shipping a
// truncated or altered answer.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== LINE) {
  fail("read-back verification failed: /output/entry.txt does not match the answer line");
}

console.log(`wrote ${length} characters to ${OUT_PATH}`);
console.log(LINE);

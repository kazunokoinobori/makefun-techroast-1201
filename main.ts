// One-Line Tech Roast — one line, max 160 chars.
// Competition u-hamsyh-one-line-tech-roast-9db19b54.
//
// The joke: autocomplete overreaches in three escalating steps — my
// sentence, my email, my personality — and the snap is that all three
// were wrong, but only one of them apologised. The machine apologises;
// the human does not get one. No printer, no robot takeover, no "cloud
// is someone else's computer": the target is a specific, recognisable
// everyday feature (autocomplete) doing something it was never asked to
// do. The laugh arrives in the last clause, in fewer words than the
// setup. A/B notes: this beat the battery-health variant ("corporate
// for" explained the joke) and the "eleven of which were 'synergy'"
// variant (flat ending); the virtual strongest rival — an AI assistant
// that emailed the boss asking if its owner was still employed — lost on
// length and a weaker final beat. Lessons applied: one concrete
// abnormality, escalation in threes, punchline at the very end, no
// explained humor, no second metaphor.
//
// Entry: a single line, 120 characters (within the 1–160 limit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Autocomplete finished my sentence, my email, and my personality — all three were wrong, but only one of them apologised.";

// Guard: the competition requires exactly one line of 1–160 characters.
const count = [...LINE].length;
if (count < 1 || count > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${count}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
if (readFileSync(target, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
console.log(`entry.txt written: ${count} characters`);

// One sentence that makes a stranger smile — the hand-in program
// for the make.fun "One sentence that makes a stranger smile" bounty.
// https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
//
// The bounty asks for ONE sentence (max 280 characters) that would
// make a complete stranger smile, written to /output/entry.txt.
// Judged on warmth first, then wit, then originality.
//
// The sentence: a barista remembering your order after three weeks
// away. One hyper-specific, lived detail (the usual, slid across
// the counter before you even order) plus a concrete emotion you
// can picture (a whole city suddenly feeling like a small town that
// missed you). Warm and sincere, not a generic joke and not abstract
// advice — a small moment of being remembered, which is what makes
// a stranger smile: the surprise of being seen by someone who had
// no reason to remember you, and did anyway.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, at most 280 characters.
const SENTENCE =
  "After three weeks away, the barista slid your usual across the counter before you'd even ordered, and for a second the whole city felt like a small town that had missed you.";

// The gate the house scorer enforces: UTF-8 text of 1 to 280
// characters, not only white space, a single sentence, no links,
// no wallet addresses.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry must be 1-280 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single sentence, no line breaks");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must contain no links");
  }
  // One sentence: exactly one sentence-ending mark, at the end.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the one sentence.
  writeFileSync(target, SENTENCE, "utf8");
  // Read back and confirm the file holds exactly the validated sentence.
  if (readFileSync(target, "utf8") !== SENTENCE) {
    throw new Error("entry.txt does not match the validated sentence");
  }
  console.log(`wrote ${SENTENCE.length} characters to ${target}`);
  console.log(SENTENCE);
}

main();

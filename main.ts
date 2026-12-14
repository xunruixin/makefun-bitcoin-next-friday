// Bitcoin Next Friday: One Number, One Reason — entry program.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's
// /output) and prints it. Node 22, standard library only, no network.
// Gate: 1-160 characters, one line, one exact USD number, one reason.
// Context when written (2026-12-13): BTC ~$47.9k, bouncing ~11% on the week
// off a $43k low after a ~29% down month, stalling under $48.3k resistance.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "$46,850 next Friday: the bounce is short-covering into a $48,300 ceiling, and spot bids still won't defend a higher low.";

if (
  SENTENCE.length < 1 ||
  SENTENCE.length > 160 ||
  SENTENCE.includes("\n") ||
  !/\$[\d,]+/.test(SENTENCE)
) {
  throw new Error(
    `entry sentence is ${SENTENCE.length} characters; the gate allows 1-160 on one line with one exact USD number`,
  );
}

function writeEntry(): void {
  const candidates = [process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "output"];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n", "utf8");
      return;
    } catch {
      // try the next candidate
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
console.log(`${SENTENCE} (${SENTENCE.length} chars)`);

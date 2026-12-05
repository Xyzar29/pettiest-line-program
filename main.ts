// The Pettiest Line a Program Ever Delivered
// Writes one line, at most 140 characters, naming the pettiest thing a
// piece of software has ever done to a person.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The printer waited until the last sheet of paper, then printed its out-of-paper error on it.";

// The bounty caps the line at 140 characters; refuse to emit an invalid entry.
if (LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

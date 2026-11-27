import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Monday, Reviewed in One Line — a deadpan review of my own Monday:
// the alarm goes off, the inbox is already angry, and the first meeting
// exists only to schedule more meetings. Concrete details, twist at the
// end, in the style of our best one-liner (Office Joke, rank 29/2,471).
const LINE =
  "Monday: my alarm went off, my inbox already had 47 unread, and my 9am was a meeting about scheduling more meetings.";

// The gate only accepts 1-200 characters, so fail loudly instead of
// writing an entry that could never be judged.
// Revised: also reject any embedded newline or surrounding whitespace —
// the entry must be exactly one line, nothing else.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Monday review must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE !== LINE.trim()) {
  throw new Error("Monday review must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters`);

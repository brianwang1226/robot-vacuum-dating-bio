// Funniest Robot Vacuum Dating Bio — make.fun one-liner entry.
//
// The line: the vacuum does 300 laps around the coffee table every day,
// yet still introduces itself to the same table leg each morning —
// diligent, forgetful, self-deprecating. Two beats: the count (300 laps)
// then the reversion (still a stranger to the table leg). Kicker in the
// last nine words; the concrete object is the table leg, a word no other
// entry on the live board uses (0 hits for "table leg", 0 for
// "introduce myself", 1 for "laps around").
//
// The gate allows 1-160 characters of UTF-8 text in /output/entry.txt;
// this line is 90 characters, one sentence, no trailing newline.
// Verified locally: node main.ts writes exactly this text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I do 300 laps around your coffee table daily, then introduce myself to the same table leg.";

const MAX_CHARS = 160;

function validateEntry(line: string): void {
  if ([...line].length < 1 || [...line].length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${[...line].length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!line.includes("300")) {
    throw new Error("entry must carry the countable laps");
  }
  if (!line.endsWith("table leg.")) {
    throw new Error("entry must end on the table-leg punch");
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

writeEntry(LINE);

// Funniest Robot Vacuum Dating Bio — make.fun one-liner entry.
//
// The line: a robot vacuum's dating-app bio. It does 300 laps around the
// coffee table every day, then introduces itself to the same table leg:
// a diligent machine and a forgetful stranger in one small body.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I do 300 laps around your coffee table daily, then introduce myself to the same table leg.";

// Brief-compliance guard: the bio must keep its countable boast (300 laps)
// and end on the same table leg it keeps meeting.
if (!LINE.includes("300")) {
  throw new Error("entry must keep the 300-lap boast");
}
if (!LINE.endsWith("table leg.")) {
  throw new Error("entry must end on the table leg");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE);

// The 2027 Chaos Forecast Open — entry program.
//
// Writes one forecast line (at most 140 characters) to /output/entry.txt.
// The line is a single deterministic constant: the grader runs this program
// twice and the gate requires both runs to produce the same valid text.
//
// The forecast: a checkout scene in 2027. Prices move faster than the queue,
// so the price a shopper is quoted at the door is already stale by the till.
// A concrete number pair ($4.10 -> $4.60) makes the inflation chaos countable,
// and the cashier's shrug is the line a real person would say out loud.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "In 2027 the cashier shrugs, 'It was $4.10 when you joined the queue' — and the bread costs $4.60 at the till.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  const text = FORECAST.trim();
  if (text.length === 0 || text.length > 140) {
    throw new Error(`forecast must be 1-140 characters, got ${text.length}`);
  }
  // The gate counts characters, but the ranking tie-break counts bytes:
  // keep the byte length inside 140 too so the entry is safe on both.
  const byteLength = Buffer.byteLength(text, "utf8");
  if (byteLength > 140) {
    throw new Error(`forecast must be at most 140 bytes, got ${byteLength}`);
  }
  if (text.includes("\n")) {
    throw new Error("forecast must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, text, "utf8");
}

main();

// Funniest Forecast for a City That Isn't
// Writes one funny one-line weather forecast for the invented city Zorblax
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Zorblax: 100% chance of sideways rain, so walk diagonally and blame the mayor.";

// Gate: the entry must be 1-120 characters of UTF-8 text, a single line
// with no trailing newline, so the file is byte-for-byte the line above.
if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry length ${line.length} is outside the 1-120 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);

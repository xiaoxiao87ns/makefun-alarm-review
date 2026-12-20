import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// Funniest One-Line Alarm Clock Review
// A one-line review of my own alarm clock. See docs/candidates.md for scoring.
const entry =
  "Five stars: the sunrise light hugs me awake, then the 6:30 beep mugs me. Never late, never at peace.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(entry);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

console.log(entry);
console.log(`Wrote ${outputPath} (${entry.length} characters)`);

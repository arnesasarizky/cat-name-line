// Your Cat's Name and Why It's Called That — one line, plain text.
// Deterministic Node 22 TypeScript, no dependencies.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Her name is Socks, because on her first night home she stole one sock from the laundry basket and carried it to bed \u2014 three years later, she still tucks it under her chin before she sleeps.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if (text.includes("\n")) throw new Error("entry must be a single line");
}

function writeEntry(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

validate(ENTRY);
const outPath = writeEntry(ENTRY);
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) throw new Error("written file does not match entry");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);

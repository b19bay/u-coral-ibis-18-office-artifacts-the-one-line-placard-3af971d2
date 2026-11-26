import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Stamp, c. 1962. Ink and wood. One word, RECEIVED, pressed 40,000 times onto paper no one ever read again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 180) {
  console.error(`entry must be 1-180 characters, got ${LINE.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back check: what landed on disk must be byte-identical to the line,
// and exactly 105 characters — the placard as specified, nothing more.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("read-back mismatch: entry.txt differs from the placard");
  process.exit(1);
}
if (written.length !== 105) {
  console.error(`entry must be exactly 105 characters, got ${written.length}`);
  process.exit(1);
}

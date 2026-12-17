// One Line: The Funniest Excuse for Being Late to Work — entry for make.fun
// Writes one excuse line to entry.txt. Gate: 1-140 chars.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: a helpful stop, then the counted cost to everyone aboard.
// The kicker flips who got found and who got lost, in five words.
const ENTRY =
  "My bus driver stopped to help a man find his bus; 30 of us found his, and lost ours.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  // The counted crowd and the found/lost flip must survive edits.
  for (const slot of ["find his bus", "30 of us", "lost ours"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");

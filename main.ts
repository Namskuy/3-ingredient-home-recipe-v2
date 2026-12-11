// The 3-Ingredient Home Recipe That Tastes Expensive — v2.
// Writes exactly one recipe line (154 chars, no trailing newline) to entry.txt.
// The line: crème brûlée — 3 exact amounts (300ml cream, 4 yolks, 60g sugar),
// one named technique (torch the top to glass), one original twist (crack the
// glass you just made to find silk beneath), and a named-person consequence
// (guests ask for the chef's name). Funnel winner over the v1 cacio e pepe
// control; see FUNNEL.md. Honors MAKEFUN_OUTPUT_DIR with fallback /output;
// never chmods /output; no network, no reads outside the repo.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "300ml cream, 4 yolks, 60g sugar — crème brûlée: bake low, chill overnight, torch the top to glass: crack it, silk beneath, guests ask for the chef's name.";
// Gate guard: the sealed scorer accepts 1-160 chars. Fail loudly here
// rather than ever emitting an over-long line.
const MAX_CHARS = 160;
if (LINE.length < 1 || LINE.length > MAX_CHARS || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-160 gate`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read-back check: the file must be byte-for-byte the line, no trailing
// newline, no extra whitespace — the gate counts every character.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the recipe line byte-for-byte");
}

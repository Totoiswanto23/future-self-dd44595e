// Texts From Your Future Self — make.fun bounty
// u-motasimfuad-texts-from-your-future-self-dd44595e
// One funny text message from the writer's future self, written to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, single line, not whitespace-only, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a text from the future self. Fresh angle (not broke/tired):
// the houseplants outlived every plan, one earned a name, and it pays no rent.
const ENTRY =
  "Future you here. Stop buying plants \u2014 in 2036 I'm still watering your mistakes, and one of them has a name now. His name is Greg. He pays no rent.";

// Gate checks, done before writing so a bad entry fails loudly instead of
// silently producing an invalid file.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry is ${charCount} characters, must be 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is whitespace-only");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The harness runs with /output as the output dir; local runs can override it
// with MAKEFUN_OUTPUT_DIR. Write exactly the entry, no trailing newline.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${charCount} characters to ${outPath}`);

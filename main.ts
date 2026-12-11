// Entry program for make.fun bounty
// "It Works on My Machine: One Line Excuse"
// (u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
// Writes the one-line excuse from entry.txt to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Node 22 stdlib only.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

const text = readFileSync(sourcePath, "utf8").trimEnd();

// Gate: UTF-8 text, 1 to 200 characters, not only whitespace, one line only.
const chars = [...text].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (!text.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}
const words = text.split(/\s+/).filter(Boolean).length;
console.log(`entry: ${chars} characters, ${words} words`);

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, outputPath);

// Read-back check: the file the grader gates must be exactly what we validated.
const written = readFileSync(outputPath, "utf8");
if (written !== readFileSync(sourcePath, "utf8")) {
  throw new Error("output does not match entry.txt");
}
console.log(`wrote ${outputPath}`);

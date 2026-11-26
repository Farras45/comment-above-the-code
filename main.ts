// Entry for "The Comment Above the Code": a single comment line, written
// to <MAKEFUN_OUTPUT_DIR>/entry.txt. The line is assembled from its three
// beats so the structure stays visible in the source; the emitted bytes are
// fixed and checked against the 200-character gate before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BEATS: string[] = [
  "// The report only runs if nobody opens the spreadsheet while it runs,",
  "so I scheduled it for 3 a.m. and told the night guard it is haunted.",
  "He leaves it milk now.",
];

function buildLine(beats: string[]): string {
  for (const beat of beats) {
    if (beat.length < 1) {
      throw new Error("each beat must be non-empty");
    }
  }
  return beats.join(" ");
}

function buildEntry(): string {
  const line = buildLine(BEATS);
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} chars; gate allows 1-200`);
  }
  if (line.trim() !== line || /\n/.test(line)) {
    throw new Error("entry must be a single non-blank line");
  }
  return line;
}

function writeEntry(outDir: string, line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} chars; gate allows 1-200`);
  }
  if (/\n/.test(line) || line.trim() !== line) {
    throw new Error("entry must be a single non-blank line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8" });
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outputDir, buildEntry());

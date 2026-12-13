import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import { sentence } from "./sentence.ts";

function entryLength(text: string): number {
  return Array.from(text).length;
}

function validateEntry(text: string): void {
  const length = entryLength(text);
  if (length < 1 || length > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${length}`);
  }
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

validateEntry(sentence);
const sentenceLength = entryLength(sentence);
if (/\s$/.test(sentence) || sentenceLength < 1 || sentenceLength > 199) {
  throw new Error(
    `Sentence must have no trailing whitespace and be 1-199 characters, got ${sentenceLength}`,
  );
}
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence, "utf8");

console.log(entryLength(sentence));

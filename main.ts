// Wallet Horoscopes for Next Week — entry program.
//
// The competition asks for one line, at most 20 words, forecasting next
// week for a crypto wallet in horoscope form. The judge is a tired degen
// weighing, in order: (1) it reads as a next-week wallet horoscope,
// (2) it makes a degen laugh, (3) it feels painfully true of a real
// wallet's week, (4) every word earns its place, (5) fresh phrasing over
// stock astrology and stock trading slang.
//
// The line below is built to that brief: the horoscope frame is explicit
// ("Your stars say sell ... by Sunday"), the joke turns on the oldest
// wallet truth there is — the thumb buys what the head refused — and the
// punchline lands on a specific, concrete image (a dog coin you do not
// even own) instead of generic "number go up" slang. Twenty words, one
// line, no explanation of the joke: the reader supplies the regret.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const HOROSCOPE =
  "Your stars say sell; your thumb says buy; by Sunday your wallet holds a dog coin you don't even own.";

const MAX_WORDS = 20;
const MAX_CHARS = 140;

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
}

function main(): void {
  validate(HOROSCOPE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, HOROSCOPE, "utf8");
  console.log(`wrote ${HOROSCOPE.length} chars, ${wordCount(HOROSCOPE)} words -> ${outPath}`);
  console.log(HOROSCOPE);
}

main();

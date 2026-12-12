// works-on-my-machine-excuse
// Entry for the make.fun bounty "It Works on My Machine: One Line Excuse".
// The program writes a single excuse line to /output/entry.txt and echoes
// the same line to stdout. No dependencies; runs on Node 22+ as-is.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 200;

// The excuse that comes right after "it works on my machine": one specific
// confession naming what differed, the exact hour, and who was watching.
const excuse: string =
  "— because my laptop is secretly production: it alone had CHECKOUT_V2=true in an uncommitted .env and Tuesday's warm cache when Priya double-clicked Pay at 3:07 a.m. and the CEO watched it fall over.";

function checkExcuse(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  const characters = [...line].length;
  if (characters > MAX_CHARACTERS) {
    throw new Error(
      `excuse is ${characters} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
}

function main(): void {
  checkExcuse(excuse);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, excuse, "utf8");
  console.log(excuse);
}

main();

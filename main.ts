// The One Percent Excuse — a program/v1 entry for make.fun.
// It writes exactly one line: the excuse a laptop gives as it dies
// at one percent battery, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// The excuse, built from its beats so each word earns its place:
// the warning, the squandered hour, the blame.
const beats = [
  "I flashed one percent for an hour",
  "and you spent it opening another tab,",
  "so this is on you.",
];

const excuse = beats.join(" ");

// A one-line excuse must stay one line: no newline, no bare whitespace,
// and short enough for the gate (1..200 characters).
function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("excuse must not be blank");
  if (line.includes("\n")) throw new Error("excuse must be a single line");
  if (line.length > MAX_CHARS) {
    throw new Error(`excuse must be 1..${MAX_CHARS} characters, got ${line.length}`);
  }
}

validate(excuse);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, excuse, "utf8");
console.log(excuse);

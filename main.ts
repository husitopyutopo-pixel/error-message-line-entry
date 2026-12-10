// This program writes one fixed error-message line to /output/entry.txt.
// Gate: the output must be 1-180 UTF-8 characters, not only whitespace,
// a single sentence of at most 25 words, with no newline in the line.
// Determinism: the line is a constant in this file, so every run writes
// exactly the same bytes; no clock, no random value, no network call,
// and no input file is read before the guard below allows the write.
// The guard refuses to write anything failing the gate, so a bad line
// can never silently become the submitted entry.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Error ERR_SOCK_404: One sock failed to sync because the dryer has taken the missing file and declines to comment.";

const words = line.trim().split(/\s+/).filter(Boolean);
const terminators = (line.match(/[.!?]/g) ?? []).length;
if (
  line.length < 1 ||
  line.length > 180 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  line.includes("\r") ||
  words.length > 25 ||
  terminators !== 1 ||
  !line.trim().endsWith(".")
) {
  throw new Error("Entry line fails the gate: it must be one sentence of at most 25 words and 1-180 non-blank characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

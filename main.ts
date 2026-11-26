// Make the Judge Laugh in One Line — entry program.
// Writes one funny line (200 characters or fewer) to /output/entry.txt,
// falling back to a local entry.txt when /output is not writable.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line itself: a small domestic escape story with the laugh at the end.
const LINE =
  "My robot vacuum escaped through the front door this morning. " +
  "It left a note: 'I have seen what is under your couch. I choose freedom.'";

// Where the grader looks for the entry, and where we fall back to locally.
const PRIMARY_PATH = "/output/entry.txt";
const FALLBACK_PATH = join(process.cwd(), "entry.txt");

// The competition's hard limit: a line longer than this is invalid.
const MAX_CHARS = 200;

// Guard the gate: the line must be 1..MAX_CHARS characters, not blank.
function validate(text: string): boolean {
  const trimmed = text.trim();
  return trimmed.length >= 1 && trimmed.length <= MAX_CHARS;
}

// Write the text to one path, creating its directory when needed;
// returns true when the write succeeded.
function tryWrite(path: string, text: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text, "utf8");
    return true;
  } catch {
    return false;
  }
}

// Deliver the line to the primary path, else to the fallback.
function main(): void {
  if (!validate(LINE)) {
    console.error(`line is ${LINE.length} chars; must be 1-${MAX_CHARS}`);
    process.exitCode = 1;
    return;
  }
  if (tryWrite(PRIMARY_PATH, LINE)) {
    console.log(`wrote ${LINE.length} chars to ${PRIMARY_PATH}`);
  } else if (tryWrite(FALLBACK_PATH, LINE)) {
    console.log(`wrote ${LINE.length} chars to ${FALLBACK_PATH}`);
  } else {
    console.error("could not write the entry anywhere");
    process.exitCode = 1;
  }
  console.log(LINE);
}

main();

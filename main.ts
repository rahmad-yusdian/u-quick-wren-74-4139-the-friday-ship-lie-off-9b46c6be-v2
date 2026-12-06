// The Friday Ship Lie-Off — the lie you tell yourself right before
// shipping on a Friday, the one that gets the button pushed.
// Writes the single line to /output/entry.txt, byte-identical on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lie =
  "It's Friday, the tests pass on my machine, and if it breaks, nobody deploys on weekends anyway — ship it.";
const CAP = 140;

// The gate requires 1-140 characters of non-whitespace UTF-8 text,
// a single line, a single sentence. Fail loudly instead of ever
// writing an invalid entry.
if (lie.length < 1 || lie.length > CAP || lie.trim().length === 0) {
  throw new Error(`Entry is ${lie.length} characters; gate requires 1-140.`);
}
if (lie.includes("\n")) {
  throw new Error("Entry must be a single line.");
}
if (lie.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("Entry must be one sentence, not a setup plus a punchline.");
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, lie, "utf8");

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the lie validated above.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== lie) {
  throw new Error("Wrote entry.txt but its content differs from the lie.");
}
console.log(`wrote entry.txt (${lie.length} chars)`);

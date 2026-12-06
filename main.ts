// The Friday Ship Lie-Off — the lie you tell yourself before shipping,
// the one that gets the button pushed.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const lie = "It's Friday, the tests pass on my machine, and if it breaks, nobody deploys on weekends anyway — ship it.";
const CAP = 140;

if (lie.length < 1 || lie.length > CAP) {
  throw new Error(`lie must be 1-${CAP} characters, got ${lie.length}`);
}
if (/\n/.test(lie)) throw new Error("lie must be one line");
if (lie.split(/[.!?]/).filter(Boolean).length !== 1) throw new Error("lie must be one sentence, not a setup plus a punchline");

const target = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), lie);

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the lie validated above.
const written = readFileSync(join(target, "entry.txt"), "utf8");
if (written !== lie) {
  throw new Error("Wrote entry.txt but its content differs from the lie.");
}
console.log(`wrote entry.txt (${lie.length} chars)`);

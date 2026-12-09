// Late Again: The One-Line Excuse-Off
// make.fun competition: u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef
//
// The program writes a single sentence — the funniest excuse for arriving
// late — to /output/entry.txt. The gate requires UTF-8 text of 1 to 140
// characters, so the line below is kept well inside that bound (111 chars).
//
// Why this line: it twists the most stock excuse of all ("traffic / my GPS
// took me the wrong way") into something fresh and specific — the GPS did
// not merely misroute, it decided today was the day for a guided tour of
// every side street in the city. It stays plausible because anyone who has
// followed a sat-nav down a maze of back roads could genuinely say it out
// loud, and the laugh lands fast: the setup ("I left on time") is denied
// by an absurd but familiar culprit in the same breath.
//
// The entry is a fixed, deterministic constant: every run writes exactly
// the same bytes, so the two grader runs agree byte for byte. No network,
// no randomness, no clock reads — the output depends on nothing but this
// file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one excuse, 111 characters.
const ENTRY =
  "Sorry I'm late — I left on time, but my GPS decided today was the day to show me every side street in the city.";

// The gate counts characters, so guard the bound in code as well: the
// entry must be non-empty and no longer than 140 characters.
const MAX_ENTRY_CHARS = 140;

if (ENTRY.length === 0 || ENTRY.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `Entry must be 1-${MAX_ENTRY_CHARS} characters, got ${ENTRY.length}.`,
  );
}

// The grader mounts /output for us; never remove it (rmSync on a mount
// point fails with EBUSY). Just make sure it exists, then overwrite the
// single output file.
const OUTPUT_DIR = "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");

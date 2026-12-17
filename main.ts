// One-line excuse from an umbrella that vanished in the rain.
//
// The joke is built like a tiny breakup speech: three concrete
// grievances only an umbrella could have (being wanted only in
// bad weather, snapped ribs, abandonment in taxis), then the
// twist ending — it did not vanish at all, it eloped with the
// wind, the one suitor who always wanted it outdoors.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 280;

const grievances = [
  "You only wanted me when it rained",
  "broke my ribs",
  "and left me in three taxis",
];

const excuse =
  grievances.join(", ") +
  " — so I didn't vanish, I eloped with the wind.";

if (excuse.length === 0 || excuse.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, excuse + "\n", "utf8");

console.log(excuse);
console.log(`wrote ${excuse.length} chars to ${OUTPUT_FILE}`);

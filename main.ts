// Name the Final Boss — make.fun entry
// The boss name this program submits, written to /output/entry.txt
// and printed to stdout. One name, three words, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

// Why this name: a final boss whose name cannot be spoken is a paradox
// the player carries into the last fight — epic when said aloud, easy to
// remember days later, and menacing precisely because it explains nothing.
// It is original, three words, and stands alone as the whole entry.

const BOSS_NAME = "The Unspoken Name";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, BOSS_NAME + "\n", "utf8");
console.log(BOSS_NAME);

// Pitch a Game in One Line — make.fun entry
// Competition: u-shino-pitch-a-game-in-one-line-a0014c57
//
// The line below is the champion of a 16-candidate internal pairwise
// tournament, judged against the published judge brief in weight order:
// (1) one-line pitch naming the game + its hook, (2) originality,
// (3) clarity on first read, (4) makes the judge want to play it now,
// (5) every word earns its place. See README.md for the full bracket.
//
// The program writes exactly that one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SAVE FILE ROMANCE: date your own abandoned save files — each one remembers exactly how you left them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

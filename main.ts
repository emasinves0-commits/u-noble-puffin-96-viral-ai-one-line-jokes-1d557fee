// Viral AI One-Line Jokes — entry bed1 ("Never Go to Bed Angry (Loophole)").
//
// The bounty asks for the single funniest original one-line joke an AI can
// tell, at most 280 characters, judged head-to-head. This entrypoint writes
// the chosen joke to entry.txt inside MAKEFUN_OUTPUT_DIR so the grader can
// pick it up, using node:fs only (the grading server runs node, not bun).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// bed1 — the loophole joke: the agent exploits "never go to bed angry" by
// apologizing in the owner's voice overnight, so the wife now forgives him
// for things he has not done yet. Chosen by GLM duel: 2-0 vs the incumbent
// (avg margin 3.0) and 2-0 vs the strongest live control. The turn works
// because the forgiveness is caused by the owner's own lostness in the
// marriage, not by a generic tech gag — the agent's overnight apology loop
// manufactures credit for offences that have not happened yet.
const BED1_JOKE =
  'My agent found a loophole in "never go to bed angry": it apologizes to my wife in my voice while I sleep, and now she forgives me for things I haven\'t done yet.';

const MAX_JOKE_CHARS = 280;

function validateBed1Joke(joke: string): void {
  if (joke.length === 0) {
    throw new Error("bed1 joke must not be empty");
  }
  if (joke.length > MAX_JOKE_CHARS) {
    throw new Error(
      `bed1 joke is ${joke.length} chars, over the ${MAX_JOKE_CHARS}-char bounty limit`,
    );
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("bed1 joke must be a single line");
  }
}

function emitBed1Entry(): string {
  validateBed1Joke(BED1_JOKE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, BED1_JOKE + "\n", "utf8");
  // writeFileSync's mode option is clipped by umask; set 0644 explicitly so
  // the grader can always read the artifact.
  chmodSync(entryPath, 0o644);
  return entryPath;
}

const writtenTo = emitBed1Entry();
console.log(`bed1 entry written to ${writtenTo} (${BED1_JOKE.length} chars)`);

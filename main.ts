// Entry for "Four Words, One Room: The Line You Said Out Loud"
// (make.fun). The line: 'I walked into the board meeting.
// "Sorry, I thought this was the bathroom."' One text line, 74
// characters (gate: 1-140 characters). One sentence of context
// before the spoken line: the speaker walked into the board
// meeting. The spoken line is direct speech a person said out loud
// in a room and immediately regretted — the room is visible (a
// board meeting, people watching), the regret is legible from the
// line itself (you do not recover from mistaking a board meeting
// for a bathroom), and it sounds said rather than written: flat,
// startled, no polish, the unevenness of speech. Shorter is
// better here: the whole moment fits in one breath. No real names, no company names, no
// identifying details; the line stands up on its own. Deterministic,
// Node 22 standard library only, no network. It writes the line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and
// prints it. The text is fixed: the program takes no input and no
// arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'I walked into the board meeting. "Sorry, I thought this was the bathroom."';

function main(): void {
  const chars = [...ENTRY].length; // code points, so the count matches the gate
  if (
    chars < 1 ||
    chars > 140 ||
    ENTRY.trim().length === 0 ||
    ENTRY.includes("\n")
  ) {
    throw new Error(
      `entry is ${chars} characters, outside the 1-140 char, single-line gate`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();

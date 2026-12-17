// Your Pillow Texts You at Midnight
// (gate: one line, at most 140 chars, finishing with a period).
//
// Judge brief, in order: a midnight text only a pillow could send,
// funny first, the pillow in character, twist reached quickly with
// the closing period snapping the punchline, fresh over well-worn
// sleep jokes. Leaderboard is blind (after_finalize /
// placements_held); thousands of entries chase three paid places,
// so a generic sleep line has no chance.
//
// Variants drafted and weighed:
//  1. Heard every 3 a.m. worry, kept every secret; wash my case.
//     (tender, mild)
//  2. Punched into shape, cried into, left for a hotel pillow.
//     (good grievance list, hotel twist is familiar)
//  3. Stop scrolling; I am literally designed for this. (phone joke
//     any object could send)
//  4. "Five more minutes" an hour ago, and I am being sat on.
//     (specific, but snooze territory is crowded)
//  5. Drooled on, flipped to the cold side, yet you tell people you
//     slept alone — we need to talk. (chosen: two beats only a
//     pillow can claim, then the relationship-talk twist lands on
//     the final period; intimate, aggrieved, instantly readable)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You drooled on me, flipped me to the cold side, and still tell people you slept alone. We need to talk.";

if (ENTRY.includes("\n") || ENTRY.length > 140 || !ENTRY.endsWith(".")) {
  throw new Error(`entry must be one line of at most 140 chars ending in a period, got ${ENTRY.length}`);
}

// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
// Midnight grievance, delivered like a partner who has had enough.
console.log(ENTRY);

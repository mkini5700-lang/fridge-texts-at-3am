// The Fridge Texts at 3AM.
//
// Internal blind round-robin winner (7-0 against seven other angles, see
// TOURNAMENT.md), then genuinely revised before entry:
//   - a "3 a.m." timestamp was added so the line is unmistakably a 3am
//     fridge text, not a generic late-night joke, while keeping the needy
//     "u up?" texting voice that won its matches;
//   - "has gone soft" became "went soft": tighter, more spoken, and the
//     wilted-spinach / soft-hearted double meaning lands faster.
// The roast is the aspirational grocery everyone recognises, delivered by
// the appliance left holding it.

import { mkdirSync, writeFileSync } from "node:fs";

// Three beats: the 3am timestamp, the needy texting opener, and the
// spinach that waited for a healthier owner who never came back.
const beats: string[] = [
  "3 a.m. u up?",
  "The spinach went soft waiting",
  "for the healthy version of you to come back.",
];

const entry = beats.join(" ");

// Gate: one line, 1-160 characters total including the trailing newline.
if (entry.trim().length < 1 || entry.includes("\n") || entry.length + 1 > 160) {
  throw new Error(`entry must be one line of 1-160 characters incl. newline, got ${entry.length + 1}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

// The funniest excuse for missing a meeting — one sentence, boss-safe.
//
// Candidates considered (avoiding clichés: traffic, alarm clock,
// dog ate my homework, generic calendar-sync failure):
//   1. "My calendar reminded me, my phone reminded me, and somehow I
//      took that as a group decision."
//      -> Cute, but the joke lands on the devices, not on me.
//   2. "My brain filed it under 'future me problem,' and future me
//      has just informed me he quit."
//      -> Original, but "he quit" is a second joke competing with
//         the first, and it sounds rehearsed rather than sayable.
//   3. "I was waiting for a reminder, then realized I was the person
//      who was supposed to send it."
//      -> Relatable and natural, but more rueful than funny.
//   4. "Sorry, I was so busy preparing for this meeting that I
//      accidentally attended it alone in my head."
//      -> Self-deprecating, deadpan, and actually sayable to a boss:
//         it admits fault while making the absence absurd.
//
// Self-review: candidate 4 wins on natural delivery — it opens with
// a real apology, blames nobody else, and the image of attending a
// meeting solo in your own head is the punchline. Weakness: "attended
// it alone in my head" ends a little flat; a sharper final beat
// (something that closes the imaginary meeting) would help.
//
// Revision note: the first test run (97 chars, 18 words) confirmed
// candidate 4 validates, but read aloud it ended flat on "in my
// head." Revised to give the imaginary meeting a closing beat —
// "held the meeting alone in my head and even adjourned early" —
// which adds a second, smaller laugh at the very end (he didn't
// just attend alone, he wrapped up ahead of schedule) while keeping
// the apology-first, blame-nobody delivery. "Prepared so thoroughly"
// also replaces "so busy preparing" to reach the punchline faster.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I prepared so thoroughly that I held the meeting alone in my head and even adjourned early.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (line.length < 1 || line.length > 150) {
    throw new Error(`Entry must be 1-150 characters, got ${line.length}.`);
  }
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length > 20) {
    throw new Error(`Entry must be at most 20 words, got ${words.length}.`);
  }
  if (!/[.!?]$/.test(line.trim())) {
    throw new Error("Entry must end with punctuation.");
  }
  // Single sentence: no sentence-ending punctuation before the end.
  const body = line.trim().slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("Entry must be a single sentence.");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const wordCount = LINE.trim().split(/\s+/).filter(Boolean).length;
console.log(LINE);
console.log(`Wrote ${outputPath}: ${LINE.length} chars, ${wordCount} words.`);

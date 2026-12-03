// The Most Honest Warning Label for Humans — round 2
// Writes one warning label to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters, one line, at most 25 words.
// Brief: funny and painfully accurate, witty not crude, honest not cruel.
//
// Round 1 shipped (rank #461/1667, score 559665):
//   "Warning: side effects include apologizing to furniture, waving back
//    at the wrong person, and rereading every text right after sending it."
//   (137 characters, 21 words)
// Its weaknesses: a three-beat list dilutes the laugh, each beat is a
// familiar meme on its own, there is no single sharp image, and
// "side effects include" is generic pharma register rather than a
// specific handling instruction.
//
// Round 2 method: 13 fresh candidates (none reusing round 1's fifteen
// premises), each judged pairwise against the round 1 line on the
// judge's criteria IN ORDER:
//   1. reads as a warning label
//   2. truth almost everyone recognises in themselves
//   3. a real laugh from wit, surprise, or understatement
//   4. one line within the word cap
//   5. specific and quotable enough to repeat
// Strict gate for shipping: a candidate must win the first criterion
// where it differs from round 1 and not lose any later criterion.
// Merely better is not enough; only a clear crush ships.
//
// Candidates (words counted, all within the 25-word cap):
//  1. Caution: contents will check the fridge every 20 minutes for food
//     that was not there the last 20 minutes. (19)
//  2. Keep refrigerated after opening: will reply "you too" when a
//     waiter says "enjoy your meal." (15)
//  3. Dosage: one alarm is never enough. Set 12, snooze 11, wake up
//     panicked and call it a morning routine. (19)
//  4. Store in a cool, dry place: will rewash the same laundry three
//     times because it sat in the machine too long. (21)
//  5. Warning: if symptoms persist, will Google them, read the worst
//     result, and quietly start planning their own funeral. (18)
//  6. Shake well before use: enters a room, forgets why, and leaves
//     pretending that was the plan all along. (18)
//  7. Keep out of reach of children: will win every shower argument
//     against people who are not even there. (18)
//  8. Use by date ignored: will keep every empty box and plastic bag
//     "just in case" until the cupboard explodes. (19)
//  9. Caution: hot surface. Will make tea, forget it exists, microwave
//     it twice, and still drink it cold. (17)
// 10. Contents under pressure: will nod through instructions, say
//     "got it," and immediately do the opposite. (15)
// 11. Do not operate heavy machinery: will look at the time on the
//     phone, lock it, and have no idea what time it is. (23)
// 12. Best before: Monday. Every diet, workout, and life reset starts
//     Monday and expires by Wednesday. (15)
// 13. Store upright: will hold the elevator button harder as if
//     pressure makes it arrive faster. (15)
//
// Pairwise vs round 1 (scores out of 5 per criterion, in order;
// round 1 baseline: 3.0 / 3.5 / 2.5 / 5 / 2.5):
//  1. 3.5/4.0/3.0/5/3.0 — wins 1 and 2, only edges 3 and 5. The
//     repeated 20 minutes is neat but the laugh stays mild. Better,
//     not a crush.
//  2. 3.0/4.5/4.0/5/4.0 — ties 1 (a storage instruction, not a
//     warning), wins the rest. Strong, but the "you too" beat is as
//     familiar a meme as round 1's beats. Runner-up.
//  3. 3.5/4.0/3.5/5/3.5 — wins 1, edges 2, 3, 5. The 12/11 numbers
//     help; the tail is soft. Better, not a crush.
//  4. 4.0/3.5/3.0/5/3.0 — wins 1 with the cool/dry pun, only ties 2
//     (not everyone rewashes three times). Not a crush.
//  5. 5.0/4.5/4.5/5/4.5 — wins 1 ("if symptoms persist" is textbook
//     warning-label language and it causes the behaviour that
//     follows), wins 2 (one near-universal behaviour instead of a
//     diluted list), wins 3 (the funeral escalation is the surprise
//     round 1 lacks, and "quietly" adds understatement), ties 4,
//     wins 5 (a repeatable tail). CRUSH.
//  6. 3.5/4.5/3.5/5/3.5 — wins 1 and 2, edges 3 and 5. Charming,
//     but gentler than 5 with no escalation. Better, not a crush.
//  7. 3.0/4.0/3.5/5/3.5 — ties 1 (the children clause is decorative),
//     wins 2. Shower arguments are well-worn. Not a crush.
//  8. 3.5/4.0/3.5/5/3.5 — wins 1, edges the rest; "cupboard
//     explodes" is the only spark. Better, not a crush.
//  9. 4.0/3.0/3.5/5/3.5 — wins 1 but LOSES 2: tea-specific, so
//     non-drinkers are excluded where round 1 is broader. Fails the
//     strict gate.
// 10. 4.0/4.5/3.0/5/3.0 — wins 1 and 2, only edges 3; the opposite
//     ending is predictable. Better, not a crush.
// 11. 4.5/5.0/4.0/5/4.0 — beats round 1 everywhere and is the
//     strongest rival. It loses head-to-head to 5: the machinery
//     prefix is arbitrary where 5's prefix causes its behaviour,
//     and the time loop is predictable where the funeral escalates.
// 12. 2.5/4.5/4.5/5/4.5 — LOSES 1: "Best before" is a food date, not
//     a warning. Under ordered criteria the first differing
//     criterion decides, so it fails despite a strong tail.
// 13. 3.0/3.5/3.5/5/3.0 — ties 1 and 2, edges 3. Not a crush.
//
// Winner: candidate 5. It replaces round 1's three separate memes
// with one causal arc — symptoms, search, worst result, funeral —
// inside a single warning-label instruction, so the laugh lands in
// one image and the tail is quotable on its own.
//
// Revision after local testing: the first build ended "start planning
// the funeral" (102 characters, 16 words, deterministic across two
// runs). That tail was blunt and left whose funeral ambiguous.
// "quietly" adds the dry understatement criterion 3 rewards, and
// "their own" makes the image specific and self-directed, which
// sharpens criterion 5 without adding cruelty: the joke is on the
// searcher, not on anyone else.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const label =
  "Warning: if symptoms persist, will Google them, read the worst result, and quietly start planning their own funeral.";

const wordCount = label.split(/\s+/).filter(Boolean).length;
const checks: Array<[boolean, string]> = [
  [wordCount <= 25, `label has ${wordCount} words, over the 25-word cap`],
  [
    label.length >= 1 && label.length <= 180,
    `label has ${label.length} characters, outside 1-180`,
  ],
  [!label.includes("\n"), "label must be a single line"],
];
for (const [ok, message] of checks) {
  if (!ok) throw new Error(message);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, label, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
console.log(`${label.length} chars, ${wordCount} words -> ${outPath}`);

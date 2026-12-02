// The Most Honest Warning Label for Humans
// Writes one warning label to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters; brief: one line, at most 25 words,
// funny and painfully accurate, witty not crude, honest not cruel.
//
// Method: 15 candidates drafted, then pairwise-eliminated on the judge's
// published order (reads as a warning label, truth almost everyone
// recognises in themselves, a real laugh from wit/surprise/understatement,
// one line within the word cap, specific and quotable enough to repeat).
//
// Candidates considered:
//  1. Warning: will confidently give directions, then quietly follow a
//     stranger who looks like they know.
//  2. Warning: says "I'm fine" at three volumes; the quietest one means
//     bring snacks and do not ask.
//  3. Warning: battery shows 1% all day, then dies instantly when asked
//     to do one small favour.
//  4. Warning: will rehearse a phone call for an hour, then let it ring
//     and text "sorry, just saw this."
//  5. Warning: needs eight hours of sleep, one compliment, and a snack;
//     will deny all three needs.
//  6. Warning: may say "on my way" from the shower; arrival times are
//     decorative.
//  7. Warning: will remember an embarrassing sentence from 2014 at 3 a.m.,
//     but not why they opened the fridge.
//  8. Warning: contains multitudes, mostly unfinished tabs, leftovers of
//     unknown age, and one charger for a phone they no longer own.
//  9. Warning: do not shake; contents will say "no worries" while
//     worrying at full volume internally.
// 10. Warning: will buy a planner to become organised, then lose it under
//     the old planner.
// 11. Warning: side effects include apologising to furniture, waving back
//     at people not waving, and rereading sent texts.
// 12. Warning: will spend twenty minutes choosing a film, then watch the
//     same show while scrolling for another film.
// 13. Caution: contents will say "five more minutes" for three hours and
//     call it a nap.
// 14. Warning: do not feed after midnight; will make life decisions and
//     order a second dinner.
// 15. Warning: fragile — handle with snacks, sleep, and at least one
//     business day's notice before phone calls.
//
// Elimination notes: the phone-call rehearsal (4) beat the shower ETA (6)
// on specificity; the 2014/fridge line (7) beat the battery metaphor (3)
// on painful truth; the stranger-directions twist (1) beat the planner
// loop (10) on surprise. The fragile/handle-with-snacks line (15) was the
// runner-up: a clean box pun, but snacks/sleep/phone-dread is well-worn
// meme territory. Candidate 11 won the final against 7 and 15 because
// "side effects include" is pure warning-label register, its three
// behaviours (apologising to furniture, waving back at the wrong person,
// rereading a text right after sending it) each land a separate wince of
// self-recognition, and the list is the most repeatable line in the field.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Revision after local testing: "every text right after sending it"
// replaces "texts immediately after sending them" — "every" makes the
// self-audit universal, "right after" lands faster than "immediately",
// and the singular "text/it" keeps the list's rhythm (furniture, person,
// text). "apologizing" takes the wider-read spelling.
const label =
  "Warning: side effects include apologizing to furniture, waving back at the wrong person, and rereading every text right after sending it.";

const words = label.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`label has ${words} words, over the 25-word cap`);
}
if (label.length < 1 || label.length > 180) {
  throw new Error(`label has ${label.length} characters, outside 1-180`);
}
if (label.includes("\n")) {
  throw new Error("label must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, label, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);

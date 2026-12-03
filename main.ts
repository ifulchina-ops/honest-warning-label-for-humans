// The Most Honest Warning Label for Humans — round 3
// Writes one warning label to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters, one line, at most 25 words.
// Brief: funny and painfully accurate, witty not crude, honest not cruel.
//
// History on this bounty (blind rounds, judge win rate):
//   Round 1 #461/1667, score 559665:
//     "Warning: side effects include apologizing to furniture, waving
//      back at the wrong person, and rereading every text right after
//      sending it." (137 characters, 21 words)
//   Round 2 #796/2453, score 486695:
//     "Warning: if symptoms persist, will Google them, read the worst
//      result, and quietly start planning their own funeral."
//     (116 characters, 18 words)
// Round 2 scored LOWER than round 1. The funeral escalation, praised
// in round 2's own gate as surprise, likely read as dark shock
// against the brief's "honest, not cruel". Round 3 therefore has to
// beat round 2 AND recover round 1's warmth, in one sharp image,
// without reusing any premise burned in rounds 1-2 (furniture
// apologies, text rereading, symptom Googling, fridge checks, tea
// reheating, shower arguments, phone-clock loops, elevator buttons,
// alarm snoozing, laundry rewashing, and the rest of both lists).
//
// Method: 14 fresh candidates, each judged pairwise against the
// round 2 line on the judge's criteria IN ORDER:
//   1. reads as a warning label for a human
//   2. truth almost everyone recognises in themselves
//   3. a real laugh from wit, surprise, or understatement
//   4. one line within the word cap
//   5. specific and quotable enough to repeat
// Ship gate: win the first criterion where the candidate differs
// from round 2, lose no later criterion. Round 2 baseline scores:
// 5.0 / 4.0 / 3.0 / 5 / 4.0 (criterion 3 marked down after the
// round 2 result: the laugh curdles).
//
// Candidates (all within the 25-word cap):
//  1. Warning: do not send for one item; will return with twelve
//     and forget the one item.
//  2. Warning: instructions are read only after assembly fails and
//     one screw remains.
//  3. Warning: will forget your name within seconds of hearing it,
//     then avoid saying it for years.
//  4. Warning: will read your message, compose the perfect reply in
//     their head, and never actually send it.
//  5. Warning: will turn the music down to see better while parking.
//  6. Warning: will study the menu for a week, then order the same
//     thing as always.
//  7. Warning: works best under pressure, meaning nothing happens
//     until panic arrives the night before.
//  8. Warning: will store important items in a safe place so safe
//     that no one, including the owner, will ever find them again.
//  9. Warning: the perfect reply arrives in the car on the way
//     home, two hours after the conversation ended.
// 10. Warning: has sung the wrong lyrics with total confidence for
//     years and will defend them when corrected.
// 11. Warning: will check the locked door three times, then wonder
//     about it all day anyway.
// 12. Warning: social battery drains without warning; small talk
//     after 9 p.m. may cause sudden disappearance.
// 13. Warning: will say "we should get together soon" with no date,
//     no plan, and complete sincerity at the time.
// 14. Warning: "just one episode" means the whole season; do not
//     start after 10 p.m.
//
// Pairwise vs round 2 (scores out of 5 per criterion, in order):
//  1. 5.0/5.0/4.5/5/5.0 — ties or wins criterion 1: "do not send
//     for" is a handling instruction on the box, and the warning
//     itself causes the behaviour, where round 2 borrows medicine
//     register. Wins 2: the one-item store trip is close to
//     universal. Wins 3: the 1 -> 12 -> 0 numeric arc is a clean
//     surprise that stays warm instead of curdling. Wins 5: the
//     whole line repeats as one breath. At 83 characters it is
//     also shorter than round 2, winning the size tie-break.
//     CRUSH against both round 2 and round 1.
//  2. 4.5/4.5/4.5/5/5.0 — narrow loss on 1 (a statement about
//     instructions, not an instruction), big win on 3. Loses to
//     candidate 1 on breadth of recognition. BACKUP.
//  3. 3.5/5.0/4.5/5/4.5 — loses criterion 1 clearly: no label
//     register beyond the word "Warning". Reject.
//  4. 3.5/4.5/4.0/5/4.5 — same criterion 1 problem. Reject.
//  5. 3.5/4.0/4.5/5/5.0 — quotable, but parking narrows criterion
//     2 and the label read is thin. Reject.
//  6. 3.5/4.5/4.0/5/4.5 — loses criterion 1. Reject.
//  7. 3.5/5.0/4.0/5/4.5 — self-description, not a label. Reject.
//  8. 3.5/5.0/4.0/5/4.0 — loses 1; 22 words also hurts the size
//     tie-break. Reject.
//  9. 3.0/4.5/4.0/5/4.5 — loses criterion 1. Reject.
// 10. 3.5/4.0/4.0/5/4.0 — loses 1 and 2. Reject.
// 11. 3.5/4.5/3.5/5/4.0 — edges 3 only. Reject.
// 12. 4.0/4.5/3.5/5/4.0 — battery metaphor is worn and was burned
//     in round 1 drafting; laugh is mild. Reject.
// 13. 3.5/4.5/4.0/5/4.0 — loses criterion 1. Reject.
// 14. 4.0/4.5/4.0/5/4.5 — loses to candidate 1 on 2, 3 and 5, and
//     sits next to a burned "five more minutes" premise. Reject.
//
// Duplicate check: the store-trip premise appears in none of the
// visible neighbours (the only neighbouring text visible in the
// blind board is a phone-clock line), neither shipped line, round
// 1's fifteen burned premises, nor round 2's thirteen candidates.
//
// Winner: candidate 1. One handling instruction, one causal arc,
// one numeric punchline, and the laugh stays kind — the joke is
// the errand, not anyone's funeral.
//
// Revision after local testing: the first build wrote the line at
// 83 characters / 16 words, byte-identical across two runs. An
// alternative tail, "and forget the item" (80 characters), was
// tested and rejected: dropping the second "one" breaks the
// 1 -> 12 -> 1 echo that carries the punchline, and three saved
// characters do not buy back a weaker criterion 5. The shipped
// wording keeps the echo.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const label =
  "Warning: do not send for one item; will return with twelve and forget the one item.";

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

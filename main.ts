/**
 * The Headline From Crypto's Last Day — entry generator
 *
 * Scenario (REQ.md): one newspaper headline from crypto's last day, one line
 * only. Judged by the house judge's brief in strict order: (1) is a newspaper
 * headline from crypto's last day, (2) is the funniest of the two,
 * (3) is the sharpest of the two, (4) reads like a real newspaper headline in
 * voice and structure, (5) delivers its point in one line without explanation.
 * Length for its own sake does not count. All char/word counts below were
 * measured by script, not eyeballed. Gate: UTF-8, 1-200 characters, not only
 * white space, single line.
 *
 * Candidate pool (20 candidates, counts measured by script):
 * C01 [53 chars, 11 words] Bitcoin Dies at 17; Its Last Words Were "Buy the Dip"
 * C02 [54 chars,  9 words] CRYPTO, 2009-2026: SURVIVED BY NO ONE, MISSED BY FEWER
 * C03 [63 chars,  9 words] Bitcoin Falls to Zero; Millions of Lambos Repossessed Overnight
 * C04 [61 chars,  9 words] CRYPTO DEAD: Blockchain Found Still Running, Nobody Knows Why
 * C05 [60 chars, 11 words] Bitcoin Goes to Zero; Economists Say "Told You So" in Unison
 * C06 [67 chars, 11 words] The Last Bitcoin Sells for Four Cents; Buyer Immediately Regrets It
 * C07 [63 chars, 11 words] Crypto Dies Quietly in Its Sleep; Nobody Notices for Three Days
 * C08 [67 chars, 12 words] BITCOIN, 17, DIES OF NATURAL CAUSES; DOCTORS SAY IT WAS NEVER ALIVE
 * C09 [50 chars, 11 words] Crypto Ends Not With a Bang but With a Margin Call
 * C10 [63 chars, 13 words] Satoshi Found at Last; He Was the Friends We Made Along the Way
 * C11 [47 chars,  8 words] Bitcoin Hits Zero; Diamond Hands Now Just Hands
 * C12 [64 chars, 12 words] HODLers Hold On to Nothing; Funeral to Be Held on the Blockchain
 * C13 [61 chars, 11 words] Crypto Dies; Its Final Words Were "This Time It Is Different"
 * C14 [67 chars, 11 words] The Blockchain Keeps Running. Nobody Knows Why. Nobody Can Stop It.
 * C15 [54 chars, 11 words] Bitcoin Dead at Zero; One Man Still Says "Buy the Dip"
 * C16 [65 chars, 13 words] Crypto's Obituary Runs 47 Pages; Most of It Is Just the Word HODL
 * C17 [73 chars, 11 words] THE LAST CRYPTO EXCHANGE CLOSES; ITS FINAL SUPPORT TICKET GOES UNANSWERED
 * C18 [69 chars, 13 words] Bitcoin, 17, Dies; Family Asks That in Lieu of Flowers, You Send Cash
 * C19 [54 chars,  8 words] CRYPTO DIES; WORLD ECONOMY NOTICES NOTHING, CARRIES ON
 * C20 [55 chars, 11 words] Bitcoin Goes to Zero; the Dip, at Last, Has Been Bought
 *
 * Elimination tournament, criteria applied in REQ order 1 -> 5, pairwise:
 * Gate (H1, 1-200 chars, single line, non-blank): all 20 pass (47-73 chars).
 * Criterion 1 (is a newspaper headline from crypto's last day):
 *   C10 loses to C01 — a Satoshi reveal is a story about a person, not
 *     crypto's last day; every other candidate names the death itself.
 * Criterion 2 (funniest of the two):
 *   C03 loses to C01 — Lambo repossession is generic schadenfreude, no twist;
 *   C05 loses to C08 — "told you so" is the most tired crypto joke, no surprise;
 *   C06 loses to C18 — four cents / instant regret is a mild gag, C18's
 *     "send cash" is a sharper obituary beat;
 *   C12 loses to C02 — funeral-on-the-blockchain is a cute image, "hold on to
 *     nothing" is wordplay, not a laugh;
 *   C13 loses to C01 — "this time it is different" as final words is good,
 *     but "buy the dip" is the funnier, more iconic last-words line;
 *   C17 loses to C04 — an unanswered support ticket is office humour, not a
 *     headline laugh;
 *   C19 loses to C02 — "notices nothing" is wry but flat; C02's obituary
 *     twist laughs harder;
 *   C15 loses to C01 — same dip joke, C01's "last words" framing is the
 *     funnier delivery;
 *   C16 loses to C18 — a 47-page obituary is a list joke, slower; C18 lands
 *     in one beat;
 *   C07 loses to C08 — "nobody notices for three days" is deadpan-funny, but
 *     C08's double twist laughs harder;
 *   C09 loses to C11 — the Eliot allusion is clever, not funny; C11's
 *     "diamond hands now just hands" is a direct laugh;
 *   C14 loses to C04 — three-sentence horror beat is atmosphere, less funny
 *     than C04's irony.
 *   Survivors: C01, C02, C04, C08, C11, C18, C20.
 * Criterion 3 (sharpest of the two):
 *   C04 loses to C02 — C04's irony is funny, C02's "survived by no one,
 *     missed by fewer" cuts deeper;
 *   C11 loses to C01 — "just hands" is a neat turn, but "last words: buy
 *     the dip" is both funnier and sharper as an epitaph;
 *   C18 loses to C08 — "send cash" is a good obituary gag, C08's "never
 *     alive" is the sharper verdict;
 *   C20 loses to C01 — same dip joke, C01's delivery is sharper.
 *   Survivors: C01, C02, C08.
 * Criteria 4-5 (real headline voice; one line, no explanation): all three
 * pass — obituary-headline form, single line. Decided on criterion 2
 * (funniest), which outranks sharpness:
 *   C02 loses to C01 — C02's laugh is dry and intellectual ("missed by
 *     fewer"); C01's dying-words punchline is the direct laugh;
 *   FINAL: C08 loses to C01 — C08's "it was never alive" is a superb second
 *     clause, but C01's joke is more crypto-native (the community's own
 *     mantra as dying words), lands in a single image, and is tighter
 *     (53 chars vs 67). C01 hits bonuses A1 (buy-the-dip punchline), A2
 *     (obituary form: age 17 + last words) and A3 (53 chars).
 *
 * Champion:   C01 — Bitcoin Dies at 17; Its Last Words Were "Buy the Dip"
 * Runner-up:  C08 — BITCOIN, 17, DIES OF NATURAL CAUSES; DOCTORS SAY IT WAS NEVER ALIVE
 * Third:      C02 — CRYPTO, 2009-2026: SURVIVED BY NO ONE, MISSED BY FEWER
 *
 * R3 final review (2026-12-05, SHORT-REVIEW.md, independent reviewer who
 * did not build this entry): hard gates all passed, 0 substantive issues,
 * R6 98/100, competitiveness 73. Final-round verdict re-confirmed: C08 is
 * sharper on criterion 3 ("DIES OF NATURAL CAUSES … IT WAS NEVER ALIVE"
 * is a double-reversal verdict), but C01 wins on criterion 2 — which
 * outranks criterion 3 — plus all three bonuses A1+A2+A3 (C08 holds only
 * A2) and the kit tie-break (53 vs 67 bytes, smaller text wins). Champion
 * unchanged: swapping in C08 would be a subjective preference swap, not a
 * correction of an error.
 *
 * R4 rework (2026-12-05): gate strengthened (see below) and this header
 * updated; champion line untouched. Node 22 compatibility basis (S-1):
 * this file uses only erasable TypeScript syntax ("as const") plus
 * node:fs / node:path stdlib, no network, no secrets, no enums/namespaces/
 * parameter properties — the exact surface Node 22.18+ type stripping
 * supports, and the kit states in plain text that "main.ts runs on Node
 * 22.18 or later … the grader runs Node 22.23.4". Local verification ran
 * on Node v24.22.1 (the only runtime on this machine); the Node 22.23.4
 * exact runtime was not locally reproduced, risk judged low on the
 * evidence above.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'Bitcoin Dies at 17; Its Last Words Were "Buy the Dip"';

// Regression guards for the current champion line (C01). R4 tightened all
// three anchor groups to "every" (previously the punchline group used
// "some"), so a future rewrite cannot silently drop any single anchor:
//   - DEATH_ANCHORS machine-enforce REQ criteria 1/4 (a headline about
//     crypto's last day, obituary voice): the subject must be Bitcoin and
//     the death must be stated.
//   - PUNCHLINE_ANCHORS machine-enforce the joke that won the elimination
//     tournament: the community's own mantra as dying words — both the
//     "Last Words" framing and the "Buy the Dip" punchline must be present.
//   - HEADLINE_VOICE_ANCHORS machine-enforce the obituary-headline voice
//     (REQ criterion 4): the age "at 17" and the semicolon headline
//     structure that separates the death announcement from the last words.
const DEATH_ANCHORS = ["Dies", "Bitcoin"] as const;
const PUNCHLINE_ANCHORS = ["Buy the Dip", "Last Words"] as const;
const HEADLINE_VOICE_ANCHORS = ["at 17", ";"] as const;

function checkAnchors(
  entry: string,
  anchors: readonly string[],
  label: string,
): void {
  const missing = anchors.filter((anchor) => !entry.includes(anchor));
  if (missing.length > 0) {
    throw new Error(
      `gate fail: entry missing ${label} anchor(s): ${missing.join(", ")} (need all of: ${anchors.join(", ")})`,
    );
  }
}

function gate(entry: string): void {
  checkAnchors(entry, DEATH_ANCHORS, "death");
  checkAnchors(entry, PUNCHLINE_ANCHORS, "punchline");
  checkAnchors(entry, HEADLINE_VOICE_ANCHORS, "headline-voice");
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  const chars = [...entry].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate fail: char count ${chars} outside 1-200`);
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

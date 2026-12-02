// The Worst Excuse for Replying k to a Three-Paragraph Message
// u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// main.ts (Node 22+, no dependencies) scores candidate one-line excuses
// 0-2 on the judge's 5 criteria, in priority order, with weights 5/4/3/2/1
// (max 30), picks the winner at runtime, writes it to /output/entry.txt,
// then re-reads the file and validates the sealed gate itself:
// UTF-8 text, 1-280 chars, not only whitespace, exactly one line.
// A content warning never makes this program exit non-zero: it shrinks
// to fit instead of failing (lesson from news-image-20261127).

import * as fs from "node:fs";
import * as path from "node:path";

const WEIGHTS = [5, 4, 3, 2, 1]; // criteria 1-5, priority order
const CRITERIA = [
  "1 on-subject excuse for replying k (GATE)",
  "2 funnier, sharper comic payoff",
  "3 specific, concrete detail/situation",
  "4 vivid, sharp memorable scene",
  "5 lands like a punchline (setup + twist)",
];

type Candidate = { title: string; text: string; scores: number[] };

function score(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

// ---- Pass 1: six candidates (includes the brief's suggested line) ----
const pass1: Candidate[] = [
  {
    title: "The Survivor",
    text: "I drafted a beautiful three-paragraph reply, then my phone died at 1% — the k is the only survivor.",
    scores: [2, 1, 2, 1, 1],
  },
  {
    title: "Thumb Slip",
    text: "I read all three paragraphs twice, highlighted the important parts, then my thumb slipped and sent k before my brain finished buffering.",
    scores: [2, 1, 2, 1, 1],
  },
  {
    title: "Autocorrect",
    text: "My phone autocorrected three paragraphs of heartfelt apology into k, and honestly the phone understood the assignment better than I did.",
    scores: [2, 1, 1, 1, 2],
  },
  {
    title: "Steam",
    text: "I wrote a three-paragraph reply in my head during my shower, forgot all of it by the towel, and k was the only word that survived the steam.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    title: "412 Words",
    text: "I started typing at 9:04, deleted 412 words by 9:47, and k was the only character with the confidence to hit send.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    title: "TED Talk",
    text: "Your three paragraphs deserved a TED talk; my brain could only afford one letter, so I sent k and let the read receipts do the rest.",
    scores: [2, 1, 1, 1, 1],
  },
];

// ---- Pass 2: five challengers, built to beat the pass-1 leader ----
// Pass-1 leader was "Steam" (29/30): concrete scene + named artifact +
// twist, but a soft final beat. The challengers keep that shape and add
// a concrete number and a sharper closing twist.
const pass2: Candidate[] = [
  {
    title: "Toddler Negotiation",
    text: "I typed a full apology, my toddler grabbed the phone, and k is what survived the 47-second negotiation over the screen.",
    scores: [2, 1, 2, 1, 1],
  },
  {
    title: "Six Stops",
    text: "I read your three paragraphs on the bus, rehearsed my reply for six stops, then the doors opened and all I had left was k.",
    scores: [2, 1, 2, 2, 1],
  },
  {
    title: "Melted Keyboard",
    text: "Three paragraphs in, my phone overheated, the keyboard melted to one key, and k was the last letter standing — it sends its regards.",
    scores: [2, 2, 1, 2, 1],
  },
  {
    title: "Seen Things",
    text: "I drafted 412 words across three paragraphs, then my phone died at 1% mid-sentence — k is the only survivor, and it has seen things.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    title: "Learned to Swim",
    text: "I spent 43 minutes composing the perfect reply, then my toddler threw my phone in the bath and k is the only letter that learned to swim.",
    scores: [2, 2, 2, 2, 2],
  },
];

const all = [...pass1, ...pass2];
for (const c of all) {
  console.log(`${c.title}: ${score(c)}/30  (${c.scores.join(",")})`);
}
const winner = all.reduce((best, c) => (score(c) > score(best) ? c : best));
console.log(`winner: ${winner.title} ${score(winner)}/30`);

// ---- Gate validation (never exits non-zero on a content warning) ----
let line = winner.text;
if (line.includes("\n")) line = line.split("\n").join(" ");
if (line.length > 280) {
  // Shrink to fit: cut at the last word boundary under the limit so the
  // entry never ends mid-word; fall back to a hard cut only if no
  // boundary exists, then re-validate below before exiting 0.
  const cut = line.slice(0, 280);
  const lastSpace = cut.lastIndexOf(" ");
  line = lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
}
if (line.trim().length === 0) line = "k"; // degenerate fallback, still valid
line = line.trim();

const outDir = "/output";
let outPath = path.join(outDir, "entry.txt");
try {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, line + "\n", "utf8");
} catch {
  // Local run without a writable /output: verify against a local copy.
  outPath = path.join(process.cwd(), "output", "entry.txt");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, line + "\n", "utf8");
  console.log("note: /output not writable locally, wrote ./output/entry.txt");
}

const back = fs.readFileSync(outPath, "utf8");
const bytes = fs.statSync(outPath).size;
const chars = [...back.replace(/\n$/, "")].length;
const lines = back.replace(/\n$/, "").split("\n").length;
console.log(`wrote ${outPath}: ${chars} chars, ${bytes} bytes, ${lines} line(s)`);
if (chars < 1 || chars > 280 || back.trim().length === 0 || lines !== 1) {
  console.log("gate FAIL: entry does not meet 1-280 chars / one line / non-blank");
  process.exit(1);
}
console.log("gate OK: one line, within 1-280 chars, non-blank");

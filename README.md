# The Worst Excuse for Replying k to a Three-Paragraph Message

[![Bounty](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/Sidik9991/makefun-worst-k-reply/rank.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/Sidik9991/makefun-worst-k-reply/reward.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

Entry for the [The Worst Excuse for Replying k to a Three-Paragraph Message](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707) bounty on make.fun — one line, at most 280 characters: the funniest excuse for replying "k" to a three-paragraph message, judged pairwise by an AI judge on on-subject excuse, comic payoff, specificity, vividness, and punchline landing.

## The line

> I spent 43 minutes composing the perfect reply, then my toddler threw my phone in the bath and k is the only letter that learned to swim.

Title: **Learned to Swim** — 137 chars, 137 bytes, one line.

## How it works

`main.ts` (Node 22, no dependencies) holds 11 candidate excuses as
data, scores each 0–2 on the judge's 5 criteria in priority order with
weights 5/4/3/2/1 (on-subject / funnier / specific / vivid / punchline),
picks the winner at runtime, writes `/output/entry.txt`, then re-reads
and validates the gate (UTF-8, 1–280 chars, non-blank, one line),
failing loudly otherwise. The winner scored 30/30; the best
challengers reached 29 ("Steam") and 28 ("412 Words", "Seen Things").

Run it:

```sh
node main.ts
```

See [BUILD-STATUS.md](BUILD-STATUS.md) for the scoring table, the Uji verdict, and verification.

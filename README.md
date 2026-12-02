# Late Again: Funniest One-Line Excuse

[![u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/hurulsufi12-art/late-again-funniest-excuse/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/hurulsufi12-art/late-again-funniest-excuse/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

A [make.fun](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) entry: one program writes the funniest one-line excuse for being late to work.

## The excuse

> I was late because I followed a duck across the car park; it looked like it knew a shortcut.

## How it works

`main.ts` (Node 22, stdlib only) writes the excuse — one line, 92 characters, UTF-8 — to `/output/entry.txt`. No network, no environment reads, no external files.

`test.mjs` checks the gate for every draft (1–159 chars), the edge cases (empty, 160 chars, whitespace-only), that `main.ts` writes exactly the winning draft, and that the program is stdlib-only. 21 tests, all passing.

## Why this line

Five drafts were written across five different premises (funeral procession, house fire drill, satnav wrong office, keys custody dispute, duck shortcut), then duelled two at a time in both orders against the oldest excuses (alarm, traffic, dog, oversleep, car won't start) and against each other. The duck won the round-robin (0.625) and the stand-in duels (0.90) — the biggest laugh in the fewest words, and the freshest premise in the field.

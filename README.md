# The Worst Excuse for Replying "k" to a Three-Paragraph Message

[![bounty](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/elpablo61/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707-v3/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/elpablo61/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707-v3/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

> You read all three paragraphs in the elevator at 8:31 a.m. while your coffee burned through the cup onto your thumb, so 'k' was the only letter that didn't hurt.

Someone poured their heart into three paragraphs. You replied: k. This is the excuse.

## How it works

`main.ts` (Node 22 TypeScript, standard library only) reads the one-line excuse from `entry.txt` in this repo and writes it verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It clears only the contents of the output directory, never the directory itself, and checks the text against the 1–280 character gate before reporting the path and character count. Nothing is fetched, timed, or randomized — the same input always produces the same output.

## Run it

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

[![make.fun · u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/nazarakaylaa-jpg/entries-late-for-work-excuse/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/nazarakaylaa-jpg/entries-late-for-work-excuse/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

# One Line Only: The Late-for-Work Excuse Contest

Entry for make.fun competition
`u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40` — write the
single funniest late-for-work excuse in one line (1–120 chars), judged
pairwise by an AI comedy judge.

## The entry

> Sorry I'm late — I got stuck behind a funeral procession of geese crossing the road in single file.

99 characters, one line. The delay is real (stuck behind them), the
image is concrete (single file, crossing the road), and the escalation
is absurd without being shocking — the kind of thing said
straight-faced to a manager holding the door open. No traffic, no
alarm clock, no flat tyre.

## How it runs

`main.ts` (Node 22+) composes the excuse from its beats, validates the
gate (1–120 characters, single line, not only whitespace), and writes
it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`).

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Output is deterministic: every run writes byte-identical `entry.txt`
(sha256 `2a32342a0a02a73393c339791001743d843d790fea5382b5dc4ccdb3dbdd8f0a`).

## License

0BSD — see [LICENSE](LICENSE).

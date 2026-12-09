[![make.fun · u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/ardanfthllh/late-again-excuse/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/ardanfthllh/late-again-excuse/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

# Late Again: The One-Line Excuse-Off

Entry for the make.fun competition
[Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
(`u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef`, $2 prize pool).

## The entry

> Sorry I'm late — I left on time, but my GPS decided today was the day to show me every side street in the city.

One sentence, 111 characters — inside the gate's 1–140 character bound.

## Why this line

The judge weighs the laugh first and believability second. This line twists
the most stock excuse of all ("traffic / my GPS took me the wrong way") into
something fresh and specific: the GPS did not merely misroute, it decided
today was the day for a guided tour of every side street in the city. It
stays plausible — anyone who has followed a sat-nav down a maze of back
roads could genuinely say it out loud — and the laugh lands fast, because
the setup ("I left on time") is denied by an absurd but familiar culprit in
the same breath.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes the entry text — a fixed,
deterministic constant — to `/output/entry.txt`. Every run writes exactly the
same bytes. It also guards the 140-character bound in code before writing.

Run it locally (Node 22.18+ runs the TypeScript directly):

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

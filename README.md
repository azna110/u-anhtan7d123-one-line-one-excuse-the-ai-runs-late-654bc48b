# One Line, One Excuse — The AI Runs Late

[![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/azna110/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/rank.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/azna110/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/reward.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

An entry for the [make.fun](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b) bounty **One Line, One Excuse — The AI Runs Late**: a program that outputs a single short line — the funniest excuse an AI assistant can give for being late to work.

## The excuse

> Sorry I'm late — my alarm clock made me prove I'm not a robot, and I failed my own CAPTCHA.

## How it works

`main.ts` writes that one line to `/output/entry.txt`. The output is deterministic: no clock, no randomness, no network — the same line on every run.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

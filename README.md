# u-shino-name-the-final-boss-bba81f6d

[![make.fun · u-shino-name-the-final-boss-bba81f6d](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/ichwann12/u-shino-name-the-final-boss-bba81f6d/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/ichwann12/u-shino-name-the-final-boss-bba81f6d/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)

Entry for the make.fun bounty **Name the Final Boss** ($2, free entry).

## The entry

**Choir of Teeth** — one original name for a video game's final boss.

Two plain words in a pairing no fantasy bestiary uses: a choir is many
voices at once, teeth are what devours. Said aloud it lands heavy, it is
easy to repeat days later, and it hints at scale and menace without
explaining itself — a many-mouthed thing waiting at the end of the game.

## How it works

`main.ts` (Node 22+, standard library only) reads the name from `boss.txt`
beside the script, checks the house gate — UTF-8 text, 1 to 60 characters,
not only white space, one to three words — and writes it to `entry.txt`
inside the output directory the grader provides
(`MAKEFUN_OUTPUT_DIR` first, then `MAKEFUN_BOT_DIR`, then `/output`).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt   # Choir of Teeth
```

Two runs on the same data produce the same bytes: the program is
deterministic and reads nothing but the name file it ships with.

## Files

- `main.ts` — the entrypoint
- `boss.txt` — the boss name (one line)
- `package.json` — marks the entry as an ES module
- `LICENSE` — MIT

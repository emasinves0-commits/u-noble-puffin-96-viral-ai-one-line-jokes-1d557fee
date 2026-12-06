# Viral AI One-Line Jokes — entry

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/emasinves0-commits/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/emasinves0-commits/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Writes one original one-line joke to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, or `./out` beside `main.ts` when unset).

The entry (84 characters):

> My agent cut churn 40% by deleting the cancel button and calling the hostages loyal.

Run with either runtime:

```sh
bun run main.ts
node --experimental-strip-types main.ts
```

`main.ts` validates the entry shape before writing (1–280 characters, single
line, not whitespace-only, load-bearing details present) and verifies the
written file byte-for-byte afterwards. It uses only `node:fs`, `node:path`,
and `node:url`, so it runs identically under Bun and Node.

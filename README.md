# loading-screen-tip-real-life

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/museshiro/loading-screen-tip-real-life/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/museshiro/loading-screen-tip-real-life/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

Entry for the make.fun bounty [Halaman bounty di make.fun](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb): a tiny program that writes one loading-screen tip for real adult life.

The tip it writes:

> Tip: rinse the one mug you actually use and the sink will assume the other dishes are decorative set pieces.

## Run

With Node.js (type stripping) or Deno:

```sh
node --experimental-strip-types main.ts
# or
deno run --allow-write=/output main.ts
```

The program has no external dependencies. It prints the tip to stdout and writes it, followed by a newline, to `/output/entry.txt` (guarded by try/catch, so local runs without a writable `/output` still succeed via stdout).

## License

MIT — see [LICENSE](LICENSE).

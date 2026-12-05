# Make.fun news image — 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/ysqzcy/makefun-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/ysqzcy/makefun-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

[View the bounty on make.fun](https://make.fun/bounty/news-image-20261205)

One image summing up the world's news of Saturday, 5 December 2026.

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. The image itself is drawn programmatically
(see `../draw_image.py` in the build workspace, not part of this repo's
run) so every word is crisp at any size.

## Stories in the image

1. **Lead — Strait of Hormuz:** a U.S. F-16 goes down near the strait;
   President Trump confirms the pilot was rescued. The cause is unclear.
2. **China:** a truck fire in a Fujian tunnel kills 26.
3. **Ukraine:** a Russian attack on Kyiv kills two; Ukraine enforces
   all-day power cuts after grid strikes.
4. **Pakistan:** Baloch separatists seize about 30 hostages at the
   Reko Diq copper mining site.
5. **Tech:** Nvidia delays its quarterly SEC filing amid a board inquiry
   into CEO Jensen Huang and export controls.
6. **United States:** jobs fall by 6,000, far short of a forecast gain
   of 90,000; ex-adviser John Bolton is sentenced to six months in
   prison over classified documents.
7. **Markets, close of 5 December:** S&P 500 −1.47%, Nasdaq −2.37%,
   Nikkei −2.70%, Bitcoin below $43,000, gold $3,783 (+0.33%).

## Run locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.

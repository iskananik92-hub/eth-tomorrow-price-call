# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/iskananik92-hub/eth-tomorrow-price-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/iskananik92-hub/eth-tomorrow-price-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the make.fun competition
[u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4):
a program that writes the sharpest one-to-two sentence call on ETH for the
next trading day — one direction, one specific checkable catalyst, and one
exact invalidation price — to `/output/entry.txt`.

## Run

```sh
node main.ts
```

Writes the call to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).
No network access; the call text is fixed in `main.ts`.

## The call

> ETH falls tomorrow as another day of net outflows from US spot ETH ETFs
> drags it lower. Invalidated if ETH closes above $1,467.20.

- Direction: down.
- Catalyst: another day of net outflows from US spot ETH ETFs (checkable
  from published daily ETF flow data).
- Invalidation: a daily close above $1,467.20 (the December 8 high, above
  the ~$1,433 level at writing time).

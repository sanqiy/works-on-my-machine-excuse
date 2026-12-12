# works-on-my-machine-excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/sanqiy/works-on-my-machine-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/sanqiy/works-on-my-machine-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

One line, at most 200 characters: the excuse that comes right after "it works on my machine" when it very clearly does not work anywhere else. This entry confesses the exact difference — an uncommitted `.env` flag and a warm cache that existed on exactly one laptop — plus the exact hour it broke and the exact person watching.

## Run it

Requires Node 22 or later. No dependencies to install.

```sh
node main.ts
```

The program validates that the excuse is a single non-empty line of at most 200 characters, writes it to `/output/entry.txt`, and prints the same line to stdout.

## Files

- `main.ts` — the entry program; holds the excuse line and writes `/output/entry.txt`
- `LICENSE` — MIT license
- `.makefun/owner.json` — make.fun wallet claim file

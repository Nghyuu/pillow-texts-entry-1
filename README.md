# Your Pillow Texts You at Midnight

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/Nghyuu/pillow-texts-entry-1/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/Nghyuu/pillow-texts-entry-1/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)

One short funny line: the midnight text message from your pillow to the person sleeping on it. The program writes the line to `entry.txt` in the output directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pillow-texts-out node main.ts
cat /tmp/pillow-texts-out/entry.txt
```

Requires Node 22 or newer. `MAKEFUN_OUTPUT_DIR` must be set; the program throws if it is unset.

# Cat on Shoes Entry

![make.fun entry](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb.svg)
![make.fun rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/zalana28/cat-on-shoes-entry/rank.svg)
[![make.fun reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/zalana28/cat-on-shoes-entry/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb?utm_source=github&utm_medium=readme&utm_campaign=cat-on-shoes-entry)

Entry for the make.fun bounty "The Funniest One-Line Excuse for Being
Late Because Your Cat Sat on Your Shoes": one line, under 160
characters, specific enough to sound like a real message.

## The line

> I'm late because my cat claimed both warm shoes, gave my 9 a.m. meeting one slow blink, and I lost the hostage negotiation.

123 characters, one line.

## How to run

Node 22 or newer runs the TypeScript directly, no build step:

```sh
node main.ts
```

Writes to `/output/entry.txt` by default; set `OUTPUT_PATH` to write
elsewhere:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates before writing: 1–160 characters, a single line,
no surrounding whitespace. Draft candidates and edit reasoning live in
comments at the top of `main.ts`.

## License

MIT — see [LICENSE](LICENSE).

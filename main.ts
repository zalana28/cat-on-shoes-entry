// Cat-on-shoes excuse — draft candidates considered in this session:
//
// 1. "Sorry I'm late, my cat sat on my shoes and wouldn't move."
//    Rejected: restates the prompt; the brief explicitly wants a real
//    detail, not a generic cat joke.
// 2. "Sorry I'm late — my cat is asleep on my warm shoes, staring like
//    a tiny landlord, and moving her would make me the villain."
//    Rejected: "tiny landlord" is good, but asleep-and-staring is a
//    contradiction and the ending explains the feeling instead of
//    landing a beat.
// 3. "My cat has claimed my shoes, my dignity, and apparently my
//    calendar, so I'll be late to everything today."
//    Rejected: list-of-three cadence is overused in this format and
//    the shoes stop being the physical obstacle.
// 4. Final below. Edit reasoning: "claimed both warm shoes" keeps the
//    brief's warm-shoes detail; "one slow blink" at the 9 a.m. meeting
//    (edit pass: cats slow-blink, and it reads as pure contempt) is
//    the stare detail compressed; "lost
//    the hostage negotiation" ends on the sender's defeat, which is
//    what a boss or friend actually needs to hear. Under 160 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 160;

const line =
  "I'm late because my cat claimed both warm shoes, gave my 9 a.m. meeting one slow blink, and I lost the hostage negotiation.";

if (line.length === 0 || line.length > LIMIT) {
  throw new Error(`entry must be 1-${LIMIT} characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have surrounding whitespace");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(`${line.length}/${LIMIT} chars -> ${outputPath}`);
console.log(line);

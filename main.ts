import { writeFileSync, chmodSync } from "node:fs";

// The Internet in One Word — the winning word.
// One word, nothing else: the whole internet, distilled.
const word = "Doomscrolling";

// The entry must be exactly one word — refuse anything else, loudly,
// instead of writing a bad entry.
if (!/^[A-Za-z]+$/.test(word)) {
  throw new Error("entry must be a single word");
}

const outPath = "/output/entry.txt";
writeFileSync(outPath, word, "utf8");
chmodSync(outPath, 0o644);

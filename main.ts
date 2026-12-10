// Wi-Fi Password Punchline Sprint entry for
// u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.
// The program writes one line of comedy about Wi-Fi passwords as plain
// text to /output/entry.txt: 1-140 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the password is stuck to the router for everyone to see, yet
// nobody can use it — my handwriting is the real security layer.
const ENTRY =
  "The Wi-Fi password is on a sticky note under the router, written in my handwriting — public, yet uncrackable.";

// Gate self-check (mirrors the sealed scorer): 1-140 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);

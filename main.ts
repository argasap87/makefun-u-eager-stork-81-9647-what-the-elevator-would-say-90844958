// What the Elevator Would Say — make.fun one-liner entry.
// The program writes a single line, the elevator speaking in its own
// voice, to /output/entry.txt.
// Hook: the elevator is an unpaid worker — its only "tip" is passengers
// jabbing its buttons. Punch lands on the last word, "buttons".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I go up and down all day for you, and the only tip I ever get is someone pressing all my buttons.";

const MAX_CHARS = 120;

const text = LINE.trim();
const length = [...text].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (!text || text.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${text}\n`, "utf8");
console.log(`wrote ${length} chars to /output/entry.txt`);

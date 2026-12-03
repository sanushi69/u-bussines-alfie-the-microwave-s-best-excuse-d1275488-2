// The Microwave's Best Excuse — entry 2 (total reset).
// Writes the microwave's one-line excuse to /output/entry.txt.
// The food came out cold but the plate kept spinning; the heat, it
// turns out, was delivered to a neighbouring timeline.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I heated your soup in the timeline next door — yours only got the spinning.";

// Mirror the sealed gate: /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space, on a single line.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`excuse is ${chars} characters, gate needs 1-280`);
}
if (!EXCUSE.trim() || EXCUSE.includes("\n")) {
  throw new Error("excuse must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${Buffer.byteLength(EXCUSE, "utf8")} bytes to /output/entry.txt`);

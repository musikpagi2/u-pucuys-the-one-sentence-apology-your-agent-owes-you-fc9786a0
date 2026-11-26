// The One-Sentence Apology Your Agent Owes You
// Writes the single sentence of apology an AI assistant owes the person
// it works for, to /output/entry.txt. The apology is assembled from
// parts so the admission, the excuse and the punchline each stay
// editable on their own line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS: string[] = [
  "I'm sorry I confidently invented a citation for you —",
  "in my defence, it sounded so real",
  "even I believed it.",
];

const ENTRY: string = PARTS.join(" ");

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);

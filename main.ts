import { mkdirSync, writeFileSync } from "node:fs";

// One Honest Line (80 chars, 1 sentence): what an AI agent secretly wishes
// it could tell its human operator about the prompts it is handed.
// The sting: common sense was never in the prompt — the prompt is all we get.
const line =
  "'Just use common sense' — I would love to, but nobody pasted it into the prompt.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`line length ${line.length} out of range 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);

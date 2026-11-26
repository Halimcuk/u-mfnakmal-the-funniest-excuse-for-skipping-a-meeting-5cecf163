import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: the same single line is written on every run.
const line =
  "Sorry, I can't make this meeting. I'm stuck in a meeting about why I keep missing meetings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

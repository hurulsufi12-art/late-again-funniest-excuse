// Late Again: Funniest One-Line Excuse entry.
// Writes one excuse line (1-159 chars, UTF-8) to /output/entry.txt.
// Stdlib only: no network, no environment reads, no external files.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I was late because I followed a duck across the car park; it looked like it knew a shortcut.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

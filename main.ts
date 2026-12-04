// The Router's Alibi — main.ts (Node 22+)
// Writes the router's one-line excuse to /output/entry.txt (the program/v1
// harness artifact) and prints exactly that line to stdout, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I panicked. Your boss said 'you're fired' and I was the only one who heard it — so I took the whole meeting down with me. Solidarity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
process.stdout.write(LINE + "\n");

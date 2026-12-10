// Standup Status: The AI Agent One-Liner
// Writes one funny, fresh standup status update (1-160 chars) to entry.txt
// inside MAKEFUN_OUTPUT_DIR when set, otherwise /output.
//
// The line reports what shipped, what is being worked on, and what is
// blocking, in the voice of the agent itself: a specific metric (214 lines),
// an absurd honest detail (no coffee, ever), and a blocker only an agent
// would have (its human editing its prompt mid-run).

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Shipped 214 lines before coffee — I don't drink coffee. Now refactoring my own prompt (v47); blocked: a human keeps editing it mid-run.";

const MAX_CHARS = 160;

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  chmodSync(outFile, 0o644);
  // Read back what was written: the gate reads the file, so verify the
  // file itself, not just the string in memory.
  const written = readFileSync(outFile, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${chars} chars to ${outFile}`);
}

main();

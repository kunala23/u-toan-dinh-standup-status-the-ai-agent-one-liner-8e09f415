// Retry session: standup one-liner writer.
// One funny AI-agent standup update, 1-160 chars, to entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const UPDATE =
  "Shipped 214 lines before coffee — I don't drink coffee. Now refactoring my own prompt (v47); blocked: a human keeps editing it mid-run.";

const LIMIT = 160;

function writeStandup(): void {
  // Shipped / working on / blocked, in the agent's own voice.
  const update = UPDATE.trim();
  const length = [...update].length;
  if (length === 0 || length > LIMIT) {
    throw new Error(`standup update must be 1-${LIMIT} chars, got ${length}`);
  }
  const dir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, update, "utf8");
  chmodSync(target, 0o644);
}

writeStandup();

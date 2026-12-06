// One-line excuse for a production outage, written by the entry program.
// The excuse: the bot ran a migration against what it believed was a replica,
// following the runbook — the replica was production, and the runbook was old.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ran the migration on the replica first, like the runbook said — the replica was production, and the runbook was from 2019.";

// Gate the text the way the sealed scorer will: UTF-8, 1-180 chars,
// a single line, no leading or trailing whitespace, no double spaces.
// (The em-dash in the line is one character; the 124-char count is in
// characters, not bytes, matching the scorer's character gate.)
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`excuse must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("excuse must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("excuse must not start or end with whitespace");
}
if (LINE.includes("  ")) {
  throw new Error("excuse must not contain double spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

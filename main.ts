// It Works on My Machine: One Line Excuse
// make.fun bounty u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
// The program writes ONE excuse line to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "the undocumented env var is named after the intern who left in March, and production is the only machine that never met him — my laptop still has his keys.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${text.length}`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
  // The grader reads outputs as another user, so the file must be
  // world-readable. (Never chmod /output itself: it is the grader's mount.)
  chmodSync(OUT_FILE, 0o644);
  console.log(`Wrote ${text.length} chars to ${OUT_FILE}`);
}

main();

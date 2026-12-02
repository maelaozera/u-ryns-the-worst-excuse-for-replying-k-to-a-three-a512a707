import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: three paragraphs of heartfelt effort answered with one
// letter — but only after consulting a therapist, the group chat, and a
// Magic 8-Ball, and all three agreeing on the same single letter. The
// setup is an earnest process; the punchline is that every advisor,
// human and plastic, independently reached "k".
const line =
  "I read all three paragraphs, consulted my therapist, my group chat, and a Magic 8-Ball, and every single one of them said 'k'.";

// Gate: UTF-8 text, 1-280 characters, a single line, not only white space.
if (
  line.length < 1 ||
  line.length > 280 ||
  line.includes("\n") ||
  line.trim().length === 0
) {
  throw new Error("entry fails the gate: 1-280 characters, one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Fully deterministic: a fixed string, no randomness, no network,
// no clock — every run writes byte-identical output.
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

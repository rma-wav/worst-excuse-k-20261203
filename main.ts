// worst-excuse-k-20261203
// Entry for make.fun competition:
// "The Worst Excuse for Replying k to a Three-Paragraph Message"
// (u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
//
// The program writes one line — the funniest excuse for replying "k"
// to a three-paragraph message — to /output/entry.txt.
// Deterministic: no network, no randomness, no clock, Node stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: specific, vivid, and landing on a punchline.
// A solemn emergency meeting of the three least qualified advisers,
// ending in the smallest possible verdict. Verified length: 120 chars.
const ENTRY =
  "My therapist, my lawyer, and my goldfish held an emergency meeting about your three paragraphs and unanimously voted: k.";

// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters,
// not only whitespace, exactly one line.
const text = ENTRY.trim();
if (text.length < 1 || text.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${text.length}`);
}
if (/\n/.test(text)) {
  throw new Error("Entry must be a single line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

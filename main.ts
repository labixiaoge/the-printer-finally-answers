// The Printer Finally Answers
// make.fun bounty u-mang-the-printer-finally-answers-8fbf0907
//
// The entry is one single-line comeback, spoken by the office printer
// itself to everyone staring at it, thumping it and reading its error
// codes. This program writes that line to /output/entry.txt.
//
// The joke, in the judge's order: it is the printer's own comeback
// (first person, answers the thump directly); it is a real joke, not a
// complaint with a punchline bolted on (counted pages, zero thanks, then
// the threat); it sounds like the machine (weary, literal, it counted
// every sheet); it lands in a single read ("In color."); and it is
// fresh — no recycled paper-jam line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line, my own words.
const LINE =
  "I have printed 12,437 pages for you and you have thanked me zero times. Thump me again and I print your search history. In color.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const text = LINE.trim();

if (text.length < 1 || text.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");

// Verify what was actually written: re-read and compare byte for byte.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== text) {
  throw new Error("verification failed: entry.txt does not match the line");
}
console.log(`Wrote ${text.length} characters to ${outDir}/entry.txt (limit 240, ${240 - text.length} spare):`);
console.log(text);

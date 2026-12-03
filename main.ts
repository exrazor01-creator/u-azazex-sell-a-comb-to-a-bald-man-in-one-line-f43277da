// Sell a Comb to a Bald Man in One Line — a single sales pitch, written to /output/entry.txt.
// Node 22+, no dependencies. Pure stdlib.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The pitch works the mismatch, not a bolted-on punchline: the comb
// "parts nothing" (it has nothing to part), so the sale is reframed
// around what a bald head does have — shine — plus a free mirror so
// the buyer can admire the result he just bought.
const ENTRY: string =
  "For just $9.99, this comb parts nothing — but it polishes your shine, tames your worries, and ships with a free mirror so you can admire the result.";

// Sealed gate (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space.
const MAX_CHARS = 199;

function main(): void {
  const line: string = ENTRY;

  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Control characters would break the single-line gate and the judge's
  // reading, so reject them with the exact code point for debugging.
  for (const ch of line) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code === 0x7f) {
      throw new Error(
        `entry must not contain control characters (found U+${code.toString(16).padStart(4, "0")})`,
      );
    }
  }
  // A sales line must read as words, not punctuation alone, and must not
  // carry an accidental double space from editing.
  if (!/[A-Za-z]/.test(line)) {
    throw new Error("entry must contain at least one letter");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain consecutive spaces");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");

  // Read-back check: what was written must be exactly the line.
  const back: string = readFileSync("/output/entry.txt", "utf8");
  if (back !== line) {
    throw new Error("read-back mismatch: /output/entry.txt differs from entry");
  }

  console.log(line);
  console.log(`length: ${line.length} characters`);
}

main();

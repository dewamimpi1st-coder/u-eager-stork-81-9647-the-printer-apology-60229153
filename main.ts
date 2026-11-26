// The Printer Apology — make.fun entry program.
// Node 22, standard library only, no network, deterministic.
// Writes the one-line entry to /output/entry.txt and verifies it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Sorry I jammed on page 47. You fed me damp bargain paper, slapped my lid, and swore — I panicked, okay?";
const MAX_CHARS = 120;
const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(`entry gate failed: ${message}`);
}

function checkEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    fail(`length ${chars} chars is outside 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) fail("entry is only whitespace");
  if (text !== text.trim()) {
    fail("entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
}

function main(): void {
  checkEntry(ENTRY);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== ENTRY) fail("read-back text does not match entry exactly");
  const backBytes = readFileSync(OUT_PATH);
  const entryBytes = Buffer.from(ENTRY, "utf8");
  if (!backBytes.equals(entryBytes)) {
    fail("read-back bytes do not match entry exactly");
  }
  if (back.endsWith("\n") || back.endsWith("\r")) {
    fail("read-back must not add a trailing newline");
  }
  console.log(
    `wrote ${[...ENTRY].length} chars (${entryBytes.length} bytes) to ${OUT_PATH}`,
  );
}

main();

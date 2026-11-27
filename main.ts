// The One-Sentence Apology Your Agent Owes You.
// Writes a single sentence of apology to /output/entry.txt.
// Node 22 stdlib only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm sorry I said 'let me just double-check that' and then checked nothing, twice.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-200 chars,
// not only whitespace, exactly one sentence.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} chars, gate is 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || /\n/.test(ENTRY)) {
  throw new Error("entry must be exactly one sentence on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

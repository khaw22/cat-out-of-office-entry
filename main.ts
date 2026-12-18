import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My human left a note: 'back in 9 days.' I sat on it for 3 hours. This is your update.";

function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: entry must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("gate: entry must be valid UTF-8");
  }
}

function assertAnchors(line: string): void {
  // Anchor check: the quoted note, both hard numbers, and the cat's
  // sitting act must all be present — they carry the judge-brief beats
  // (owner away, cat voice, turn in the final clause).
  for (const anchor of ["'back in 9 days.'", "3 hours", "sat on it"]) {
    if (!line.includes(anchor)) {
      throw new Error(`anchor: missing ${JSON.stringify(anchor)}`);
    }
  }
  if (!line.endsWith("This is your update.")) {
    throw new Error("anchor: turn must land in the final clause");
  }
}

function assertGlance(line: string): void {
  // Glance check (Playbook v4): the first 40 characters must already
  // carry the scene — the cat's human gone, the note, the timeframe.
  const first40 = [...line].slice(0, 40).join("");
  if (!first40.includes("My human left a note")) {
    throw new Error("glance: opening must name the cat's human and the note");
  }
  if (!first40.includes("9 days")) {
    throw new Error("glance: opening must carry the 9-day absence");
  }
}

function main(): void {
  assertGate(LINE);
  assertAnchors(LINE);
  assertGlance(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();

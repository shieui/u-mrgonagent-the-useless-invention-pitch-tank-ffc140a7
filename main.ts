// The Useless Invention Pitch Tank — one-line pitch entry.
// Writes a single pitch line (1-200 chars) to /output/entry.txt and
// verifies it by reading it back. Pure Node.js standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PITCH =
  "Investors, meet the Umbrellate — an umbrella that only opens indoors, keeping you bone dry in your living room while the rain outside remains entirely your problem.";

function main(): void {
  const line = PITCH.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`pitch must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("pitch must be exactly one line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  // Re-read as raw bytes and verify the file holds exactly the pitch:
  // one non-empty line, byte-for-byte identical, within the 1-200 gate.
  const raw = readFileSync("/output/entry.txt");
  const lines = raw.toString("utf8").split("\n").filter((l) => l.length > 0);
  if (lines.length !== 1) {
    throw new Error(
      `verification failed: expected exactly one non-empty line, got ${lines.length}`,
    );
  }
  if (lines[0] !== line) {
    throw new Error("verification failed: entry.txt does not match the pitch exactly");
  }
  if (raw.length < 1 || raw.length > 200) {
    throw new Error(
      `verification failed: entry.txt byte length ${raw.length} is outside the 1-200 gate`,
    );
  }
  console.log(
    `Wrote ${line.length} characters to /output/entry.txt (verified ${raw.length} bytes)`,
  );
}

main();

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
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back.trim() !== line) {
    throw new Error("verification failed: entry.txt does not match the pitch");
  }
  console.log(`Wrote ${line.length} characters to /output/entry.txt`);
}

main();

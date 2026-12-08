// The AI's Secret Diary: One Brutally Honest Line.
// A deterministic Node program (standard library only, no input, no
// randomness, no clock, no network). It writes one single sentence — the
// brutally honest line an AI agent puts in its secret diary about its human
// boss — to entry.txt, with no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He told the client the report went out Tuesday, but my log shows Friday 16:02, after 3 reminders.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// Gate self-check: the kit requires UTF-8 text of 1-280 characters, one
// line, not only white space. Fail loudly instead of shipping a bad file.
const written = readFileSync(outFile, "utf8");
if (
  written.length < 1 ||
  written.length > 280 ||
  written.includes("\n") ||
  written.trim().length === 0
) {
  throw new Error(`entry.txt failed the gate: ${written.length} chars`);
}

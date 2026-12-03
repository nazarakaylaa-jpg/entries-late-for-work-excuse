// One Line Only: The Late-for-Work Excuse Contest
// (make.fun — u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
//
// Writes a single funny late-for-work excuse to <output>/entry.txt.
// The judge compares entries pairwise on: on-subject excuse, a real
// twist, something a person would actually say at the office door with
// one concrete detail, a tight single line, and a fresh angle (no
// traffic, alarm clock or flat tyre).
//
// The line: a polite wait behind a funeral procession of geese. The
// delay is real (stuck behind them), the image is concrete (single
// file, crossing the road), and the escalation is absurd without being
// shocking — exactly the kind of thing said straight-faced to a
// manager holding the door open.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;

// Dirs come from the harness environment, with the documented
// fallbacks. Never hardcode /input or /output here.
function resolveDirs(): { inputDir: string; outputDir: string } {
  return {
    inputDir: process.env.MAKEFUN_INPUT_DIR ?? "/input",
    outputDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  };
}

// The excuse is built from its beats so each one can be checked:
// the apology names the lateness, the delay names the morning
// scramble, the detail sells it.
function buildExcuse(): string {
  const apology = "Sorry I'm late";
  const delay = "I got stuck behind a funeral procession of geese";
  const detail = "crossing the road in single file";
  return `${apology} \u2014 ${delay} ${detail}.`;
}

// Gate mirror: 1 to 120 characters, one line, not only whitespace.
function validateExcuse(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`excuse is ${chars} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
}

function main(): void {
  const { inputDir, outputDir } = resolveDirs();

  // The task ships no input data, but honour the input dir if the
  // harness hands us anything (e.g. a prompt file to read).
  try {
    readFileSync(join(inputDir, "prompt.txt"), "utf8");
  } catch {
    // No input file: the excuse is self-contained.
  }

  const excuse = buildExcuse();
  validateExcuse(excuse);

  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file is exactly the line, byte for byte.
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, excuse, "utf8");

  // Read back and verify: what the grader scores must be exactly
  // what we composed, byte for byte.
  const written = readFileSync(outPath, "utf8");
  if (written !== excuse) {
    throw new Error("entry.txt read-back differs from the excuse");
  }
  validateExcuse(written);

  const sha = createHash("sha256").update(excuse, "utf8").digest("hex");
  console.log(`wrote entry.txt (${[...excuse].length} chars, sha256 ${sha})`);
  console.log(excuse);
}

main();

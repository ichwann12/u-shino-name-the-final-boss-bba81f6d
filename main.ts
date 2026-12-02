// SPDX-License-Identifier: MIT
// Name the Final Boss — writes one boss name to /output/entry.txt.
//
// The name is a single line in boss.txt, kept beside this script so the
// entry's artifact is a file of its own, not a string buried in code.
// The program reads it relative to this script (never process.cwd()),
// checks the gate the house scorer applies (UTF-8 text, 1 to 60
// characters, not only white space), and writes it, byte for byte, to
// entry.txt inside the output directory the grader provides.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir(): string {
  // The grader's output directory comes first: the bot directory is
  // read-only in the grading sandbox, so writing there fails the run.
  const preferred = process.env.MAKEFUN_OUTPUT_DIR;
  if (preferred !== undefined && preferred.trim() !== "") {
    return preferred;
  }
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir !== undefined && botDir.trim() !== "") {
    return botDir;
  }
  return "/output";
}

function loadBossName(): string {
  const raw = readFileSync(join(scriptDir, "boss.txt"), "utf8");
  const name = raw.trim();
  if (name.length < 1 || name.length > 60) {
    throw new Error(
      `boss name must be 1 to 60 characters, got ${name.length}`,
    );
  }
  if (!/\S/.test(name)) {
    throw new Error("boss name must not be only white space");
  }
  // The judge's brief weighs a name of one to three words first: a
  // sentence or a slogan loses to any final boss name, so refuse one here
  // rather than ship an entry that cannot win its first comparison.
  const words = name.split(/\s+/).length;
  if (words < 1 || words > 3) {
    throw new Error(`boss name must be 1 to 3 words, got ${words}`);
  }
  return name;
}

function main(): void {
  const name = loadBossName();
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), name, "utf8");
  console.log(`wrote entry: ${name}`);
}

main();

// Doppio poster entry: carry the posted X URL into the grading output.
//
// The entry is a poster image plus the link to the post on X. That link
// lives in POST.json at the repo root, and the grader expects it to be
// present in the output directory, so this program copies it across.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoRoot: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const fileName = "POST.json";

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(repoRoot, fileName), join(outputDir, fileName));
} catch (error: unknown) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy ${fileName}: ${detail}`);
  process.exit(1);
}

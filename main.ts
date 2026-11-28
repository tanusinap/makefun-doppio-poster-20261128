// Carry the published-post record into the output folder.
//
// The live X post URL for this entry lives in POST.json at the repo root.
// This program's only job is to place a copy of that record where the
// judging harness looks for output. It produces nothing else.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const recordName = "POST.json";

try {
  mkdirSync(outDir, { recursive: true });
  const sourcePath = join(repoRoot, recordName);
  const targetPath = join(outDir, recordName);
  copyFileSync(sourcePath, targetPath);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`Could not copy ${recordName}: ${reason}`);
  process.exit(1);
}

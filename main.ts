import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Stop rehearsing tomorrow's argument on me; I'm memory foam, not emotional storage.";

if (line.length < 1 || line.length > 140 || !line.endsWith(".")) {
  throw new Error("entry line must be 1-140 characters and end with a period");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // Output dir may be owned by the grader; ignore.
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);

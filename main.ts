// Placard from 3026 — one deadpan museum wall card, a single sentence.
// Node stdlib only. Writes exactly one file: $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve data via this file's own location, never process.cwd().
const __dirname = dirname(fileURLToPath(import.meta.url));
void __dirname;

// The wall card: one sentence, deadpan, about one specific 2026 object.
const LINE =
  "Toaster, 2026: a countertop box that browned sliced bread by heating both sides at once, used every morning by owners who then scraped the blackened result and ate it anyway.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  try {
    chmodSync(outFile, 0o644);
  } catch {
    // Best effort only; file mode is not part of the gate.
  }
}

main();

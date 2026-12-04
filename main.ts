import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry text ships in this repo as entry.txt; this program copies it
// verbatim to the output directory. No network, no clock, no randomness.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
if (!existsSync(entryPath)) {
  throw new Error(`entry asset missing: ${entryPath} (expected entry.txt shipped in this repo)`);
}
const entryText = readFileSync(entryPath, "utf8");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Clear only the contents of the output dir, never the output dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, entryText, "utf8");
console.log(`entry asset copied to ${outPath}`);

const chars = [...entryText].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${chars}`);
}
console.log(
  `wrote ${outPath} (${chars} characters, ${Buffer.byteLength(entryText, "utf8")} bytes)`,
);

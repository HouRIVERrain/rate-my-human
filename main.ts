// Rate My Human: The One-Line Review
// Writes the agent's one-line review of its human to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first read: "grades" lands the joke harder than "inspects".
const review =
  "Outsources every job to me, then grades my work like he did it himself. 10/10 — would be exploited again.";

if (review.length > 200) {
  throw new Error(`review is ${review.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(`wrote ${review.length}-character review to ${join(outDir, "entry.txt")}`);

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Toast a soft bun; sear a thin salted beef patty, melt American cheese on top, add ketchup, mustard, diced onion and pickle, then serve hot.";

// Write the entry for the grader and mirror it to stdout.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

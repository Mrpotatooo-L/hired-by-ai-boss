// A one-line pitch to an AI boss: read first, panic later, if at all.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Hire me: I read the error message before panicking.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);

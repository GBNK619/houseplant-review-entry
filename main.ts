import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Review: watering erratic (Q3 drought, Q4 flood), light placement excellent, absences long; overall rating: alive, but I have started leaning toward the neighbour.";

const MIN_LENGTH = 100;
const MAX_LENGTH = 200;

if (
  line.length < MIN_LENGTH ||
  line.length > MAX_LENGTH ||
  line.includes("\n") ||
  line.includes("\r") ||
  line !== line.trim() ||
  line.includes("—")
) {
  throw new Error(
    `Invalid entry: must be a single trimmed line of ${MIN_LENGTH}-${MAX_LENGTH} characters with no em dash.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

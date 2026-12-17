// Explain Your Job to Grandma in One Line — final entry, chosen from
// 320 screened concepts (40 modern jobs x 8 angles) after 50 check rounds.
// The job is named up front, receipts/soup/pantry give grandma a kitchen
// scene she knows, and the twist lands on the last word: spreadsheets.
// Verified locally: 20 words (brief max 25), 123 characters (gate 1-200).
// Keep the line verbatim; any edit must be recounted.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Grandma, I'm a data analyst: I study receipts to predict soup sales before rain — your pantry instincts, with spreadsheets.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);

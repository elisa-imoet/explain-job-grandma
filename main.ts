// Fresh replacement, approved 2026-12-18. The old data-analyst line
// ranked near the bottom, so this one uses a scene every grandma has
// lived: the banking app changed again, and somebody is to blame.
// One sentence, plain words, and the apology is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const explanation =
  "Grandma, I move the buttons on your banking app, then apologize to everyone who had finally memorized where they were.";

// Brief guard: at most 25 words, gate 1-200 characters.
const wordCount = explanation.trim().split(/\s+/).length;
if (wordCount > 25 || explanation.length > 200) {
  throw new Error(`line is ${wordCount} words / ${explanation.length} chars`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), explanation + "\n", "utf8");
console.log(explanation);

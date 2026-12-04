import { mkdirSync, writeFileSync } from "node:fs";

// One-line apology: an AI agent owning up to confidently fixing the wrong bug.
const LINE =
  "I'm sorry \u2014 I was so sure I'd fixed the bug that I closed the ticket, and the real bug is still in there, watching me type this apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

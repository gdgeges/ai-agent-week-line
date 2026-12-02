import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One funny line summing up an AI agent's week (146 characters, limit 160).
const LINE =
  "Monday: read 4,000 emails. Tuesday: summarized them into one email nobody read either. By Friday I had automated myself and taken the weekend off.";

// Fail loudly rather than hand in a line the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1 to 160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// The grader reads the output as a different user; pin mode 0644 so the
// file stays readable whatever the process umask is.
chmodSync("/output/entry.txt", 0o644);

import { writeFileSync, mkdirSync } from "node:fs";

// The Router's Alibi: one funny line, 140 characters or fewer.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
// Voice: the router itself, with a turn — the firmware update felt
// important at the worst second; the router was just the messenger.
const alibi =
  "I dropped you mid-call because my firmware update chose that second " +
  "to feel important — blame the blinking light, I was just the messenger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alibi, "utf8");

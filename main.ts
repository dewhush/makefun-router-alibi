import { writeFileSync, mkdirSync } from "node:fs";

// The Router's Alibi: one line, 140 characters or fewer (gate: 1-140 chars).
// Router voice + turn: the drop was the firmware update's ego, not mine.
const line =
  "I dropped you mid-call because my firmware update chose that second " +
  "to feel important — blame the blinking light, I was just the messenger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "I dropped you mid-call because my firmware update chose that exact second to feel important — blame the blinking light, I was just the messenger.", "utf8");

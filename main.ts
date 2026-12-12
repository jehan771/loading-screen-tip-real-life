// Loading screen tip for surviving everyday adult life.
// Writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const tip =
  "Pro tip: Buy the plunger today; tomorrow it is not an errand, it is a confession.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");

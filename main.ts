// SPDX-License-Identifier: MIT
// One loading-screen tip for real adult life.
import { mkdirSync, writeFileSync } from "node:fs";

const tip: string =
  "Tip: rinse the one mug you actually use and the sink will assume the other dishes are decorative set pieces.";

console.log(tip);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", tip + "\n", "utf8");
} catch {
  // Local runs may not have a writable /output; stdout above still carries the tip.
}

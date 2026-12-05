import { writeFileSync, mkdirSync } from "node:fs";

// The Pettiest Line a Program Ever Delivered — make.fun entry.
// One line, 1–140 characters, naming the pettiest thing a piece of
// software has ever done to a person.
const LINE =
  "The app asked 'Are you still there?' while my fingers were still on the keys.";

function main(): void {
  const text = LINE.trim();
  if (text.length === 0) throw new Error("entry is empty");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length > 135) {
    throw new Error(
      `entry too long: ${text.length} chars (gate cap 140, guard 135)`,
    );
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} chars to /output/entry.txt`);
}

main();

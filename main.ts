import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One sentence, 19 words: a modern job named up front, explained
// through a toddler every grandma has watched press every button,
// with her own grandson as the punchline she is racing.
const line: string =
  "I'm a software tester, Grandma: I press every button wrong on purpose, like a toddler, before your grandson can.";

const here: string = dirname(fileURLToPath(import.meta.url));
const localFallback: string = join(here, "entry.txt");

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  } catch {
    writeFileSync(localFallback, line + "\n", "utf8");
  }
  console.log(line);
}

writeEntry();

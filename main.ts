import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The joke in three beats: name the job for Grandma, borrow the
// toddler she has watched mash every button in reach, then race
// her grandson to the punchline. Joined, it stays one sentence.
const jobIntro: string = "I'm a software tester, Grandma:";
const toddlerBeat: string =
  "I press every button wrong on purpose, like a toddler,";
const grandsonPunchline: string = "before your grandson can.";
const line: string = [jobIntro, toddlerBeat, grandsonPunchline].join(" ");

const scriptFolder: string = dirname(fileURLToPath(import.meta.url));
const spareCopyPath: string = join(scriptFolder, "entry.txt");

function checkTheLine(text: string): void {
  const wordCount: number = text.split(/\s+/).filter(Boolean).length;
  if (wordCount > 25) {
    throw new Error(`one-liner ran long: ${wordCount} words`);
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`one-liner out of gate range: ${text.length} chars`);
  }
}

function deliverToGrandma(): void {
  checkTheLine(line);
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  } catch {
    writeFileSync(spareCopyPath, line + "\n", "utf8");
  }
  console.log(line);
}

deliverToGrandma();

// One line spoken by the fridge light at 3 a.m.
// Draft was flat summary. Sharpened: open door in frame, Maya's lasagna named,
// whispered 'poison check' excuse, breakfast blame on the cat, last-clause turn
// that the cat cannot reach the shelf the lasagna sat on.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I'm the fridge light, 3 a.m.: door open, you're eating Maya's leftover lasagna, whispering 'poison check' — at breakfast, blame the cat, who can't reach it.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
if (line.includes("\n") || line.includes("\r")) throw new Error("must be single line");
if (line.length > 160) throw new Error(`too long: ${line.length}`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
const back = readFileSync(out, "utf8").trimEnd();
if (back !== line) throw new Error("read-back mismatch");
console.log(`wrote ${line.length} chars to ${out}`);
console.log(line);

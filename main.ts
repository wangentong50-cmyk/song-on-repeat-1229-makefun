// The song on repeat in your headphones the longest, confessed in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const confession: string =
  "Mr. Brightside, on repeat for roughly the four-thousandth time — I live inside that 3:42 apartment now, and honestly the rent is extremely reasonable.";

function assertOneLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("confession must be exactly one non-empty line");
  }
  if (!trimmed.includes("Brightside")) {
    throw new Error("confession must name the song");
  }
  return trimmed;
}

const line = assertOneLine(confession);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);

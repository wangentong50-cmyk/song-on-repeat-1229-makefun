// The song on repeat in your headphones the longest, confessed in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const confession: string =
  "It is Mr. Brightside for roughly the four-thousandth time — I no longer so much listen to it as live inside it, and honestly, for a three-minute-forty-two-second apartment, the rent is extremely reasonable.";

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

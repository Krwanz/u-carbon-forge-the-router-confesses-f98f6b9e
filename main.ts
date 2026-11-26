import { mkdirSync, writeFileSync } from "node:fs";

// The Router Confesses — revised line: the generic "Sorry," is gone, so
// the smug confession leads, and the em-dash gives the kicker its beat.
// The router read the script, hated the twist, and killed the Wi-Fi
// as a favour — petty, smug, one breath, no buffering cliché.
const line =
  "I read the script, hated the twist, and pulled the plug so you'd never have to suffer the ending — you're welcome.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must have no leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(line);
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`wrote ${line.length} chars to ${outDir}/entry.txt`);

import { mkdirSync, writeFileSync } from "node:fs";

// One-line sick-day excuse: escalating fever imagery, punchline last.
// Length is verified at runtime below; the gate allows 160 characters.
const excuse =
  "Sorry, I can't come in: my fever's so high my dreams need subtitles, my cough has a backup singer, and my bed just filed a restraining order against my alarm.";

if ([...excuse].length > 160) {
  throw new Error(`excuse too long: ${[...excuse].length} chars`);
}

let written = false;
for (const dir of ["/output", "output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, excuse + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Grader provides /output; locally fall back to ./output.
  }
}
if (!written) throw new Error("could not write entry.txt");
console.log(excuse);
console.log(`chars=${[...excuse].length}`);

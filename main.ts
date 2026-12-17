import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I only need one more dependency: the tiny one that apologizes to the other 1,400 packages it is about to invite to the install.";
const MAX_CHARS = 280;
const REQUIRED = ["one more dependency", "apologizes", "1,400 packages", "install"];
const BANNED = ["just one more", "trust me", "works on my machine", "TODO", "lorem"];

function fail(message: string): never {
  throw new Error(`one-more-dependency-line: ${message}`);
}

function validate(line: string): void {
  if (line.length === 0) fail("line is empty");
  if (line.length > MAX_CHARS) fail(`line is ${line.length} chars, cap is ${MAX_CHARS}`);
  if (line.includes("\n") || line.includes("\r")) fail("line must be a single line");
  if (!/^[\x20-\x7E]+$/.test(line)) fail("line must be printable ASCII");
  if (!line.endsWith(".")) fail("line must end with a period");
  if (line.startsWith(" ") || line.endsWith(" ")) fail("line must not have surrounding spaces");
  if (line.includes("  ")) fail("line must not contain double spaces");
  for (const phrase of REQUIRED) {
    if (!line.toLowerCase().includes(phrase.toLowerCase())) {
      fail(`line is missing required phrase: ${phrase}`);
    }
  }
  for (const phrase of BANNED) {
    if (line.toLowerCase().includes(phrase.toLowerCase())) {
      fail(`line contains banned stock phrase: ${phrase}`);
    }
  }
  // The joke only lands if the "tiny" dependency drags in a crowd:
  // require a colon setup and a package count in the thousands.
  if ((line.match(/:/g) ?? []).length !== 1) fail("line must contain exactly one colon");
  const countMatch = line.match(/([\d,]+) packages/);
  if (!countMatch) fail("line must state how many packages are invited");
  const packageCount = Number(countMatch[1].replace(/,/g, ""));
  if (!Number.isInteger(packageCount) || packageCount < 1000) {
    fail(`package count ${packageCount} is not absurd enough for the excuse`);
  }
  const wordCount = line.split(" ").length;
  if (wordCount < 12 || wordCount > 40) fail(`word count ${wordCount} is out of range`);
  // "Tiny" must stay ironic: it has to appear before the crowd it invites,
  // and the apology has to come before the install, not after the damage.
  if (line.indexOf("tiny") > line.indexOf("1,400")) fail("tiny must precede the crowd");
  if (line.indexOf("apologizes") > line.indexOf("install")) fail("apology must precede install");
}

function main(): void {
  validate(LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) fail("MAKEFUN_OUTPUT_DIR is not set");

  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  const payload = LINE + "\n";
  writeFileSync(entryPath, payload, "utf8");

  const readBack = readFileSync(entryPath, "utf8");
  if (readBack !== payload) fail("entry.txt read-back is not byte-identical to payload");
  if (Buffer.byteLength(readBack, "utf8") !== Buffer.byteLength(payload, "utf8")) {
    fail("entry.txt byte length mismatch");
  }

  process.stdout.write(payload);
}

main();

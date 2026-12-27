import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((n) => n.endsWith(".in")) || readdirSync(inputDir)[0];
const data = readFileSync(join(inputDir, name));
const parts = [];
const LF = Buffer.from([10]);

function passes(line) {
  let i = 0;
  let j = line.length - 1;
  while (i <= j && (line[i] === 32 || line[i] === 9 || line[i] === 13)) i++;
  while (j >= i && (line[j] === 32 || line[j] === 9 || line[j] === 13)) j--;
  if (i > j || line[i] !== 123 || line[j] !== 125) return false;
  try {
    JSON.parse(line.toString("utf8"));
    return true;
  } catch {
    return false;
  }
}

let start = 0;
while (start < data.length) {
  const nl = data.indexOf(10, start);
  const end = nl === -1 ? data.length : nl;
  const line = data.subarray(start, end);
  if (passes(line)) parts.push(line, LF);
  if (nl === -1) break;
  start = nl + 1;
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), Buffer.concat(parts));

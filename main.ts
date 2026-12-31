// Reverse the lines of a file, byte for byte.
// Lines end at LF only; a trailing LF ends the last line
// and no empty line follows it, while a last line with no
// LF still counts and gains one in the answer. An empty
// input gives an empty output, still written. Every other
// byte of every line is kept exactly. Reads the one test
// file /input/<id>.in and writes /output/<id>.out.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 10;

// Record line starts, then copy lines back in reverse.
function reversed(data: Buffer): Buffer {
  if (data.length === 0) return data;
  const starts: number[] = [0];
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF && i + 1 < data.length) starts.push(i + 1);
  }
  const endsWithLf = data[data.length - 1] === LF;
  const out = Buffer.alloc(data.length + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    let end = k + 1 < starts.length ? starts[k + 1] - 1 : data.length;
    if (k === starts.length - 1 && endsWithLf) end = data.length - 1;
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = LF;
  }
  return out;
}

const name = readdirSync("/input").sort()[0];
const data = readFileSync(join("/input", name));
mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", name.replace(/\.in$/, ".out")), reversed(data));

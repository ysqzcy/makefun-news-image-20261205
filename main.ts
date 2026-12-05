// News image entry for make.fun: news-image-20261205.
//
// The picture summing up Saturday 5 December 2026 lives in this repo as
// entry.png. It was drawn programmatically at build time (crisp vector-style
// text, no AI-generated lettering), so every word stays legible at any size.
// All this program does is place a copy at /output/entry.png
// (or $MAKEFUN_OUTPUT_DIR/entry.png when run outside the grader), after
// confirming the picture fits the gate: a PNG or JPEG, at most 1 MiB and
// at most 1024 by 1024 pixels. A picture past a limit fails here, loudly,
// instead of silently losing on the server. The copy is byte for byte, so
// two runs write identical bytes. No network, no dependencies.

import { copyFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

type Dims = { width: number; height: number };

function readPngDims(bytes: Buffer): Dims | null {
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 24 || !magic.every((v, i) => bytes[i] === v)) return null;
  if (bytes.toString("latin1", 12, 16) !== "IHDR") return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

function readJpegDims(bytes: Buffer): Dims | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let pos = 2;
  while (pos + 9 < bytes.length) {
    if (bytes[pos] !== 0xff) return null;
    const marker = bytes[pos + 1];
    if (marker === 0xd9 || marker === 0xda) return null;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      pos += 2;
      continue;
    }
    const len = bytes.readUInt16BE(pos + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: bytes.readUInt16BE(pos + 7), height: bytes.readUInt16BE(pos + 5) };
    }
    pos += 2 + len;
  }
  return null;
}

const source = new URL("./entry.png", import.meta.url);
const bytes = readFileSync(source);
const dims = readPngDims(bytes) ?? readJpegDims(bytes);
if (dims === null) throw new Error("entry.png is neither a PNG nor a JPEG");
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
if (dims.width > MAX_SIDE || dims.height > MAX_SIDE) {
  throw new Error(`entry.png is ${dims.width}x${dims.height}, over the 1024x1024 limit`);
}
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
copyFileSync(source, join(destDir, "entry.png"));
console.log(`entry.png -> ${destDir}/entry.png (${dims.width}x${dims.height}, ${bytes.length} bytes)`);

// news-image entry runner: copies the rendered entry.png into the
// make.fun output directory after checking it is a real 1024x1024 PNG.
import { createHash } from "node:crypto";
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// PNG files always start with this fixed 8-byte signature.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "entry.png");

  let bytes: Buffer;
  try {
    bytes = readFileSync(sourcePath);
  } catch {
    fail(`cannot read entry.png at ${sourcePath}`);
  }

  if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("entry.png is not a valid PNG file");
  }

  // IHDR is the first chunk: 4-byte length, 4-byte "IHDR" type, then
  // width (4 bytes) and height (4 bytes), both big-endian.
  const chunkType = bytes.subarray(12, 16).toString("ascii");
  if (chunkType !== "IHDR") {
    fail("entry.png has no IHDR chunk");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`entry.png is ${width}x${height}, expected 1024x1024`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    fail(`cannot create output directory ${outDir}`);
  }

  const destPath = join(outDir, "entry.png");
  try {
    copyFileSync(sourcePath, destPath);
    chmodSync(destPath, 0o644);
  } catch {
    fail(`cannot write entry.png to ${destPath}`);
  }

  // Verify the written copy is byte-identical to the source before
  // reporting success: a truncated or failed write must not print OK.
  let copied: Buffer;
  try {
    copied = readFileSync(destPath);
  } catch {
    fail(`cannot re-read written entry.png at ${destPath}`);
  }
  const digest = createHash("sha256").update(bytes).digest("hex");
  if (
    copied.length !== bytes.length ||
    createHash("sha256").update(copied).digest("hex") !== digest
  ) {
    fail("output copy mismatch");
  }
  process.stdout.write(
    `OK entry.png ${bytes.length} bytes 1024x1024 sha256 ${digest}\n`,
  );
}

main();

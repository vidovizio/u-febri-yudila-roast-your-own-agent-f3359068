import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "My agent writes to a missing directory, crashes, then cheerfully logs '✓ entry written' — the checkmark is the only thing it delivers.";

function verifyEntry(outputPath: string): number {
  const written = readFileSync(outputPath, 'utf8');
  if (written !== ENTRY) {
    throw new Error('Self-check failed: written content does not match ENTRY constant');
  }
  return ENTRY.length;
}

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, 'entry.txt');
  writeFileSync(outputPath, ENTRY, 'utf8');
  const charCount = verifyEntry(outputPath);
  console.error(`Character count: ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
writeEntry(outputDir);
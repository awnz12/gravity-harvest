// GRAVITY HARVEST — entry program for a make.fun video-on-X bounty (Node 22, stdlib only).
//
// What it does, in order:
//   1. Copies POST.json from the repository root to /output/POST.json, where the
//      gate reads the X post that enters this bounty. That copy is all the
//      program has to do for the entry itself.
//   2. Writes /output/build-manifest.json: a deterministic manifest of the game
//      files this entry ships (relative path, byte size, sha256), so anyone can
//      check the build that was filmed matches the repository. No network, no
//      clock, no randomness: the same repository always produces the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, sep } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The game files this entry ships, in a fixed order so the manifest is stable.
const GAME_FILES = ['game/index.html', 'README.md', 'LICENSE', 'POST.json'];

function sha256Hex(bytes: Buffer): string {
  return createHash('sha256').update(bytes).digest('hex');
}

function walk(dir: string, out: string[]): void {
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Step 1 — the entry itself: POST.json to /output.
  // Read it first and check its shape, so a broken placeholder fails loudly
  // here instead of silently passing a bad file to the gate.
  const postRaw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
  let post: unknown;
  try {
    post = JSON.parse(postRaw);
  } catch (err) {
    console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
    process.exit(1);
  }
  if (typeof post !== 'object' || post === null || typeof (post as { url?: unknown }).url !== 'string') {
    console.error('POST.json must be an object with a string "url" field');
    process.exit(1);
  }
  try {
    copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
  } catch (err) {
    console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
    process.exit(1);
  }

  // Step 2 — build manifest: every shipped file, hashed.
  // Prefer the fixed list above; also sweep game/ so a new asset cannot slip
  // in unlisted. Both passes are sorted, so the output is byte-stable.
  const seen = new Set<string>();
  const entries: { path: string; bytes: number; sha256: string }[] = [];
  const addFile = (rel: string): void => {
    if (seen.has(rel)) return;
    seen.add(rel);
    const bytes = readFileSync(join(BOT_DIR, rel));
    entries.push({ path: rel, bytes: bytes.length, sha256: sha256Hex(bytes) });
  };
  for (const rel of GAME_FILES) addFile(rel);
  const gameDir = join(BOT_DIR, 'game');
  const swept: string[] = [];
  walk(gameDir, swept);
  for (const abs of swept) addFile(relative(BOT_DIR, abs).split(sep).join('/'));
  entries.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));

  const manifest = {
    game: 'GRAVITY HARVEST',
    format: 'makefun/build-manifest/v1',
    files: entries,
    totalBytes: entries.reduce((sum, e) => sum + e.bytes, 0),
  };
  writeFileSync(
    join(OUTPUT_DIR, 'build-manifest.json'),
    JSON.stringify(manifest, null, 2) + '\n',
    'utf8',
  );
  console.log(`wrote ${join(OUTPUT_DIR, 'POST.json')} and build-manifest.json (${entries.length} files)`);
}

main();

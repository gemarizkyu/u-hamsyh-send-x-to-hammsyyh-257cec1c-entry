// Entry program for the make.fun "Send X to @hammsyyh_" bounty (program/v1, Node 22,
// standard library only).
//
// The entry itself is an X post: a short video recommending people follow @hammsyyh_
// for AI agents, Web3 and crypto insights, posted natively on X with the play code in
// its text. The video was rendered in this build session with ffmpeg (16 s vertical,
// 1080x1920, H.264 + AAC) and the post's address goes in POST.json below. This
// repository hands the house that address, and this program is all the grader needs
// from the code side: it copies POST.json from the repository root into the output
// directory, where the gate reads it and scores the post's public view count
// (score = views).
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success and exits non-zero if POST.json cannot be copied.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

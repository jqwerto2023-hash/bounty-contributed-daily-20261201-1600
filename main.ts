// Entry for the make.fun money-contributed bounty (Node 22, standard library only).
// It copies BOUNTY.json from the repository root to /output/BOUNTY.json, where the
// gate reads it. That is all the program has to do: the entry is the bounties
// themselves, launched through make.fun's sponsor flow, each charging an entry fee,
// and BOUNTY.json names every one of them. The house reads the money their counted
// entrants paid in make.fun's own database. Nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'BOUNTY.json'), join(OUTPUT_DIR, 'BOUNTY.json'));
} catch (err) {
  console.error(`BOUNTY.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// The gate reads the bounties from /output/BOUNTY.json and looks each one up in
// make.fun's own database; this entry names the bounties @you-hi launched through
// the sponsor flow, each charging an entry fee.
const named = JSON.parse(readFileSync(join(OUTPUT_DIR, 'BOUNTY.json'), 'utf8')) as {
  bounties?: string[];
};
console.log(`BOUNTY.json copied to ${OUTPUT_DIR}; it names ${named.bounties?.length ?? 0} bounties.`);

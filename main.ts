// My Knee Says Rain — entry for u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line is written to land in a single read: one concrete
// detail carries the joke, no setup is wasted. The cap check
// mirrors the bounty gate so a local run fails loudly instead
// of handing in an over-long entry.
const entry = "Son, I don't need the weather app. My knee says rain, my hip says Tuesday, and your grandmother says I'm not allowed to be right out loud anymore.";

const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');

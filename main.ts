// My Knee Says Rain — a grandpa text in one line.
//
// Grandpa does not trust the weather app because his body is
// the original forecast: knee for rain, hip for the day of
// the week. The punchline is domestic, not meteorological —
// grandma has banned him from being right out loud, which
// tells you how often the knee wins. Fifty years of marriage
// in one subordinate clause.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "Son, I don't need the weather app. My knee says rain, " +
  "my hip says Tuesday, and your grandmother says I'm not " +
  "allowed to be right out loud anymore.";

// Gate: at most 200 characters, one line. Checked locally so
// an over-long edit fails here instead of at grading.
const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');

// ETH Tomorrow: Sharpest Price Call Wins
// Writes one fixed, sharp ETH price call for the next trading day to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No network access: the call text is fixed in this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: direction down, catalyst is the next day of net outflows from
// US spot ETH ETFs (checkable from published daily flow data), and the
// invalidation is one exact price — a daily close above $1,467.20, the
// December 8 high, above the ~$1,433 level at writing time. A close above
// that high breaks the down move, so the level genuinely proves the call
// wrong if reached.
const CALL =
  "ETH falls tomorrow as another day of net outflows from US spot ETH ETFs drags it lower. Invalidated if ETH closes above $1,467.20.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check, mirroring the competition's sealed scorer: 1-240 characters.
if (CALL.length < 1 || CALL.length > 240) {
  console.error(`Call is ${CALL.length} characters; must be 1-240.`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`Wrote ${CALL.length} characters to ${join(outDir, "entry.txt")}`);

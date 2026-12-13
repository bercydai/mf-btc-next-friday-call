import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "$46,400 next Friday (Dec 18): the Dec 9 25 bps Fed hike flipped U.S. spot BTC ETFs back to $238M in two-day outflows, draining the bid below $48,000.";

if (ENTRY_LINE.includes("\n") || [...ENTRY_LINE].length > 160) {
  throw new Error("Entry violates single-line or 160-character limit");
}

const outDir = process.env.LOCAL_OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY_LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);

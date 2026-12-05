// Bitcoin Closing Price on 7 December — make.fun entry.
//
// Writes one exact BTC price call plus one sentence of concrete reasoning
// to /output/entry.txt: the Binance BTC/USDT daily close on 7 December 2026.
//
// The call ($44,850) and its reasoning were set at build time from the live
// tape (CoinGecko, Sun 6 Dec ~03:35 WIB): BTC ~$43,322, 24h change about
// -9.5%, after Friday's flash crash from ~$52,000 to a ~$40,800 low on
// ~$3.8B of liquidations. Spot buyers are defending $43,000 while the
// pre-crash shelf where shorts stacked sits at $45,000, so the Dec-7 close
// is called just under that shelf: a grind, not a breakout.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: one exact price in USD, one sentence of reasoning.
// 191 characters, inside the 1-240 gate. No trailing newline.
const ENTRY =
  "$44,850 — Friday's $3.8B liquidation flush drove BTC to a $40,800 low, " +
  "and with spot buyers defending $43,000 the bounce grinds toward the " +
  "$45,000 shelf where shorts stacked before the crash.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Clear only the CONTENTS of the output dir, never the dir itself
// (the grader's /output is a mount point).
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

writeFileSync(OUT_FILE, ENTRY, "utf8");

// Self-check: enforce the gate (1-240 chars, not only whitespace) and
// verify the file on disk is byte-exact, so a bad write fails loudly
// instead of shipping a silently invalid entry.
const written = readFileSync(OUT_FILE, "utf8");
if (written.length < 1 || written.length > 240 || written.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${written.length} characters`);
}
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry text byte-exact");
}

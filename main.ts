// Christmas Day Bitcoin Call — Tier B entry (make.fun).
//
// A short English outlook on Bitcoin that ends with one Christmas Day
// 2026 price call: a point price, a range, and a stated confidence.
// The call is anchored to a published model median rather than picked
// from thin air, then adjusted for the drivers named in the text.
//
// Market facts behind the outlook (verified 7 Dec 2026 ~11:25 WIB):
//   - Binance BTC/USDT near $47,200 (Finnhub $47,266 at 04:16 UTC),
//     after closing 6 Dec at $47,201.48 — a ~14% rebound from the
//     5 Dec low of $40,832.87, the lowest since early 2024.
//   - The rebound followed OpenAI and Anthropic saying an AI-found
//     encryption flaw was no immediate threat; the move was driven
//     largely by short covering, with the largest short-liquidation
//     cluster at $47,015 ($46.9M) and the largest long cluster below
//     at $45,442.
//   - BTC is still down about 38% over 30 days, so the bounce is a
//     relief rally inside a downtrend, not a confirmed reversal.
//   - A public volatility model puts the 31 Dec 2026 median at
//     $46,373 (likely range $38,058-$56,506). The call below sits
//     just above that median, with a narrower range, because the
//     Fed decision on Wednesday and thin holiday liquidity argue
//     for drift rather than a fresh leg in either direction.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 800;

const POSITION =
  "Bitcoin trades near $47,200 after rebounding 14% from Saturday's " +
  "$40,833 low — its lowest since early 2024 — when OpenAI and " +
  "Anthropic said an AI-found encryption flaw was no immediate threat.";

const FRAGILITY =
  "The bounce is real but fragile: BTC is still down about 38% in 30 " +
  "days, and the move was driven largely by short covering, with the " +
  "largest short-liquidation cluster at $47,015 ($46.9M).";

const DRIVERS =
  "Into year-end, three drivers matter: Wednesday's Fed decision, " +
  "which can reprice risk fast; whether the quantum scare stays " +
  "contained; and thin holiday liquidity, which amplifies moves both ways.";

const DIRECTION =
  "With the Fed capping upside and the $45,442 long-liquidation " +
  "cluster containing downside, BTC drifts sideways into Christmas.";

const CALL =
  "Christmas Day call: $46,500 (range $41,000–$52,000), confidence 55%.";

const ENTRY_TEXT = [POSITION, FRAGILITY, DRIVERS, DIRECTION, CALL].join(" ");

function checkEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length === 0 || text.length > MAX_CHARS) {
    problems.push(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim() !== text) {
    problems.push("entry must not be padded with whitespace");
  }
  if (!text.endsWith(CALL)) {
    problems.push("entry must end with the single Christmas Day call");
  }
  if ((text.match(/Christmas Day call:/g) ?? []).length !== 1) {
    problems.push("entry must contain exactly one Christmas Day call");
  }
  if (!/range \$[\d,]+–\$[\d,]+/.test(text)) {
    problems.push("the call must state a price range");
  }
  if (!/confidence \d+%/.test(text)) {
    problems.push("the call must state a confidence");
  }
  // English only: the text must be plain ASCII apart from the em dash
  // and en dash used as punctuation.
  const stripped = text.replace(/[—–]/g, "");
  if (/[^\x00-\x7F]/.test(stripped)) {
    problems.push("entry must be written in English (unexpected non-ASCII character)");
  }
  return problems;
}

function main(): void {
  const problems = checkEntry(ENTRY_TEXT);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
  console.log(`wrote ${ENTRY_TEXT.length} characters to ${OUTPUT_PATH}`);
}

main();

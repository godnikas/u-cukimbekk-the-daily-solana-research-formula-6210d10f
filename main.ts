import { mkdirSync, writeFileSync } from "node:fs";

// The Daily Solana Research Formula: a practical AI workflow that automates
// daily Solana market research and alerting, as ordered steps with named
// sources, real thresholds, and a loop that survives quiet Sundays and
// violent Mondays alike.
const formula =
  "Run at 06:00 UTC: 1) CoinGecko + Binance for SOL price/volume, Helius + Solscan for on-chain flows, Coinalyze for funding/OI, LunarCrush + X for sentiment. 2) Score each 0-3; act when total is 7+, SOL moves 5% in 1h, or a whale moves $1M+. 3) GPT-4o-mini drafts the 5-bullet brief with the three strongest drivers named. 4) Telegram alert via n8n, dedupe 6h by hash, max 3/day, no alerts 00:00-06:00 UTC. 5) Retry 3x, cache last good, page on-call after two failures, log to Grafana, $50/mo cap. Sunday quiet days still run: no brief unless a trigger fires, so noise never pages anyone.";

if (!formula.trim()) {
  throw new Error("Formula must not be empty");
}
if (formula.length > 600) {
  throw new Error(`Formula is ${formula.length} characters, over the 600 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote ${formula.length} characters to /output/entry.txt`);

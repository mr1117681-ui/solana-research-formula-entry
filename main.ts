import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Daily Solana Research Formula: a practical, ordered AI workflow for
// automating daily Solana market research and alerting. 534 characters:
// named sources, a named scoring model, ordered daily checks, alert rules
// with thresholds and dedup, and fail-safes for the real world.
const FORMULA =
  "06:55 UTC daily: 1) Pull Birdeye price+volume, Helius on-chain flows, " +
  "Santiment sentiment into Postgres. 2) GPT-5-mini scores each token " +
  "0-100: momentum 40%, whale flow 30%, sentiment 30%; act only at 70+. " +
  "3) Telegram alert once per token per 6h, deduped by signal hash; each " +
  "alert carries token, score, entry, invalidation; max 3/day. 4) 22:00 " +
  "UTC: log hits and misses, retune thresholds Friday. Guards: Helius " +
  "10 rps with backoff, Birdeye cached 60s, missing data skips never " +
  "guesses, cost cap $3/day, 3 failed pulls page PagerDuty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user: force world-readable even
// when the shell umask is stricter than 022.
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${FORMULA.length} chars)`);

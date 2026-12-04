// Bitcoin Price Call: One Number, One Case
// Deterministic entry — no network, no randomness, no clock.
//
// Research basis (4 Dec 2026 ~10:30 WIB, CoinGecko + news):
//   BTC ~$52,384, -11.6% in 24h, fell from ~$59.5k to a ~$50,900 low on
//   3 Dec (NSA / post-quantum warning); RSI 17.4; $2.6B liquidations;
//   Fear & Greed 6 (extreme fear).
// Levels behind the call:
//   $51,000 = 28-month low just broken; $48,248-49,242 = neckline
//   projection (no support in between); invalidation above $60,000.
// Candidate won head-to-head vs snap-back $57,700 and sideways $52,900:
//   the number sits inside the named neckline projection, the
//   evidence-to-number path is the clearest, and the risk is stated.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin $48,700 at 21:00 WIB, 5 Dec 2026. The quantum-panic break below the $51,000 28-month low leaves no support until the $48,248–49,242 neckline projection, with $2.6B liquidations and Fear & Greed at 6; sellers press on into the weekend. Wrong if BTC reclaims $60,000.";

if (ENTRY.length > 280) {
  throw new Error(`entry too long: ${ENTRY.length} chars (max 280)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });

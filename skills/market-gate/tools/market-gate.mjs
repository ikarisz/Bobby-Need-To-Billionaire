#!/usr/bin/env node
/**
 * market-gate.mjs — the ฿1,000,000,000 ceiling test, in arithmetic instead of vibes.
 *
 *   node market-gate.mjs --buyers 9400 --price 24000 --share 0.15 --margin 0.8
 *   node market-gate.mjs --buyers 120000 --price 12000 --share 0.1 --gate 1e9 --label "Shopee sellers"
 *
 * Flags:
 *   --buyers   reachable buyers you can actually reach and bill   (count)
 *   --price    realistic ANNUAL price per buyer                   (฿/yr)
 *   --share    attainable share of those buyers, 0–1              (default 0.10)
 *   --margin   gross margin, 0–1                                  (default 0.70)
 *   --gate     revenue ceiling required to enter                  (default 1e9 ฿/yr)
 *   --label    name of the candidate
 *
 * Prints the ceiling, the gate verdict, the profit ceiling, and how many customers
 * each milestone needs — because "N customers" is the number that tells the truth.
 */

function num(flag, fallback) {
  const i = process.argv.indexOf(flag);
  if (i === -1 || !process.argv[i + 1]) return fallback;
  const v = Number(process.argv[i + 1]);
  return Number.isFinite(v) ? v : fallback;
}
function str(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const label = str("--label", "candidate");
const buyers = num("--buyers", NaN);
const price = num("--price", NaN);
const share = num("--share", 0.10);
const margin = num("--margin", 0.70);
const gate = num("--gate", 1e9);

if (!Number.isFinite(buyers) || !Number.isFinite(price)) {
  console.error("\n  market-gate: --buyers and --price are required.\n" +
    "  e.g. node market-gate.mjs --buyers 9400 --price 24000 --share 0.15 --margin 0.8\n");
  process.exit(1);
}
if (share <= 0 || share > 1) { console.error("  --share must be between 0 and 1"); process.exit(1); }
if (margin <= 0 || margin > 1) { console.error("  --margin must be between 0 and 1"); process.exit(1); }

const baht = (n) => "฿" + Math.round(n).toLocaleString("en-US");
const human = (n) => {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "k";
  return String(Math.round(n));
};

const ceiling = buyers * price * share;
const profitCeiling = ceiling * margin;
const pass = ceiling >= gate;
const pctOfGate = (ceiling / gate) * 100;
const buyersNeededForGate = gate / price;
const shareNeededForGate = buyersNeededForGate / buyers;

console.log("\n  ── MARKET GATE ─────────────────────────────────────────────");
console.log("  candidate        " + label);
console.log("  reachable buyers " + human(buyers) + "  (" + buyers.toLocaleString("en-US") + ")");
console.log("  annual price     " + baht(price) + "/yr");
console.log("  attainable share " + (share * 100).toFixed(1) + "%");
console.log("  gross margin     " + (margin * 100).toFixed(0) + "%");
console.log("  ────────────────────────────────────────────────────────────");
console.log("  CEILING          " + baht(ceiling) + "/yr   (" + human(ceiling) + ")");
console.log("  profit ceiling   " + baht(profitCeiling) + "/yr   (" + human(profitCeiling) + ")");
console.log("  gate             " + baht(gate) + "/yr");
console.log("  ────────────────────────────────────────────────────────────");

if (pass) {
  console.log("  ✅ PASS — " + pctOfGate.toFixed(0) + "% of the gate. Proceed to the path check.");
} else {
  console.log("  ❌ FAIL — " + pctOfGate.toFixed(1) + "% of the gate. Kill it or widen ONCE.");
  console.log("     To clear the gate you would need " + human(buyersNeededForGate) +
    " paying buyers at " + baht(price) + "/yr,");
  console.log("     i.e. " + (shareNeededForGate * 100).toFixed(1) + "% of every buyer you named" +
    (shareNeededForGate > 1 ? "  — more buyers than exist. Structurally impossible at this price." : "."));
  const priceForGate = gate / (buyers * share);
  console.log("     Or hold the share and charge " + baht(priceForGate) + "/yr" +
    (priceForGate > price * 5 ? "  — a different product for a different buyer, not a price change." : "."));
  console.log("     Widening axes: geography · adjacent buyer · second product · up-market tier.");
}

console.log("\n  customers needed at " + baht(price) + "/yr");
for (const target of [1e6, 1e7, 1e8, 1e9]) {
  const n = target / price;
  const reachable = n <= buyers * share;
  console.log("    " + ("฿" + human(target) + "/yr").padEnd(10) +
    String(Math.ceil(n)).padStart(12) + " customers   " +
    (reachable ? "within reach" : "beyond the attainable share"));
}

if (margin < 0.3) console.log("\n  ⚠ margin under 30% — this is a logistics business, not a software one. Re-check the model.");
if (share > 0.3) console.log("\n  ⚠ share above 30% — defend this in one sentence or lower it. Distribution sets share, not quality.");
if (price < 1000) console.log("\n  ⚠ annual price under ฿1,000 — consumer-scale volumes required. Confirm the channel can deliver them.");
console.log("");

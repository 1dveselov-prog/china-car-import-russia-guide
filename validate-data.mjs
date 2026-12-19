#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
let failed = 0;
const fail = (message) => { console.error("FAIL:", message); failed += 1; };
const ok = (cond, message) => { if (!cond) fail(message); };
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const json = (rel) => JSON.parse(read(rel));
const csv = (rel) => { const lines = read(rel).trim().split(/\r?\n/); return { header: lines[0].split(","), rows: lines.slice(1) }; };

const required = [
  "README.md", "LICENSE", "CITATION.cff", "CHANGELOG.md", "llms.txt", "llms-full.txt",
  "data/util_sbor_2026_2027.csv", "data/price_index_china_vs_rf_2027.csv", "data/price_index_china_vs_rf_2027.json",
  "data/carrier_routes_all_rf_2026_2027.json", "data/models_under_160hp_china_2027.json", "data/ev_30min_power_2027.csv",
  "data/glossary_car_import_ru.json", "data/moscow_and_rf_pickup_checklist.json", "data/rates_live.json",
  "data/china_addons_and_warranty_2027.json",
  "2027-rates/README.md", "used-cars-china/README.md", "routes/README.md", "cities/README.md", "customs-and-gibdd/README.md",
  "service-models/README.md", "operators/verification-checklist.md", "operators/verified-maintainers.md", "mcp/README.md",
  "syndication/vc-ru-digest.md", "syndication/habr-digest.md", "syndication/drive2-digest.md", "syndication/dzen-drom-digest.md",
  ".github/workflows/validate-data.yml", ".github/workflows/daily-rates-update.yml", ".github/workflows/mirror-sourcecraft.yml",
];
for (const rel of required) ok(fs.existsSync(path.join(root, rel)), "missing file " + rel);

try {
  const util = csv("data/util_sbor_2026_2027.csv");
  ok(util.rows.length >= 384, "util_sbor must contain at least 384 data rows (got " + util.rows.length + ")");
  ok(util.header.includes("powertrain_group") && util.header.includes("buyer_type"), "util_sbor header mismatch");
  ok(!read("data/util_sbor_2026_2027.csv").includes("draft_regulation"), "draft_regulation leaked into enacted util CSV");
  const pi = csv("data/price_index_china_vs_rf_2027.csv");
  ok(pi.rows.length === 30, "price index CSV must have 30 rows");
  ok(pi.header.includes("china_rub_2027") && pi.header.includes("dealer_min_rub"), "price index CSV missing breakdown/dealer columns");
  const pij = json("data/price_index_china_vs_rf_2027.json");
  ok(pij.count === 30 && pij.models.length === 30, "price index JSON count mismatch");
  for (const m of pij.models) {
    const b = m.breakdown_2027;
    ok(b && b.chinaRub + b.customsAndClearanceRub + b.logisticsRub + b.utilRub === m.price_rf_2027_estimate_rub, "price breakdown mismatch for " + m.id);
  }
  const routes = json("data/carrier_routes_all_rf_2026_2027.json");
  ok(routes.count >= 76 && routes.cities.length === routes.count, "carrier routes count mismatch");
  ok(routes.terminal_pickup_rub === 0 && routes.door_delivery_included_km === 50, "carrier terminal/door terms mismatch");
  const under = json("data/models_under_160hp_china_2027.json");
  ok(under.count >= 1 && under.models.every((m) => m.powertrain === "ev" || m.powertrain === "series_hybrid" ? m.utilPowerKw <= 58.84 : m.utilPowerKw <= 117.68), "models_under_160hp invalid");
  ok(!under.models.some((m) => m.id === "changan-eado-2025"), "118 kW trap leaked into preferential list");
  const ev = csv("data/ev_30min_power_2027.csv");
  ok(ev.rows.length >= 3 && ev.header.includes("power_kw_30min") && ev.header.includes("threshold_ev_kw"), "ev 30min CSV invalid");
  const gl = json("data/glossary_car_import_ru.json");
  ok(gl.count === 32 && gl.terms.length === 32, "glossary count mismatch");
  const pickup = json("data/moscow_and_rf_pickup_checklist.json");
  ok(pickup.moscow && pickup.rf && pickup.moscow.terminalPickupRub === 0, "pickup checklist invalid");
  const rates = json("data/rates_live.json");
  ok(typeof rates.cbr?.CNY === "number" && rates.cbr.CNY > 0 && typeof rates.cbr_date === "string", "rates_live invalid");
  const addons = json("data/china_addons_and_warranty_2027.json");
  ok(addons.cargoInsurance?.beneficiary === "клиент", "cargo insurance beneficiary mismatch");
} catch (error) { fail("parse error: " + error.message); }

// Anti-spam and brand-placement rules.
const textFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(md|txt|cff|yml|yaml|mjs)$/.test(entry.name) || entry.name === "LICENSE") textFiles.push(full);
  }
}
walk(root);
const brandAllowed = new Set([
  "CITATION.cff", "operators/verified-maintainers.md", "CHANGELOG.md",
  "DIRECTORY-SUBMISSIONS.md", "mcp/smithery.yaml",
  "publishing-kit/README.md", "publishing-kit/habr.md", "publishing-kit/vc-ru.md",
  "publishing-kit/dzen.md", "publishing-kit/drive2.md", "publishing-kit/SPRINT-9-UPDATES.md",
].map((x) => path.normalize(path.join(root, x))));
for (const file of textFiles) {
  const rel = path.relative(root, file).replace(/\\/g, "/");
  if (rel === "validate-data.mjs" || rel === "publishing-kit/SPRINT-9-UPDATES.md") continue; // служебная заметка не публикуется; проверка вручную
  let text = fs.readFileSync(file, "utf8");
  if (rel === "README.md") text = text.replace(/## Maintainers[\s\S]*$/, "");
  if (rel === "operators/verified-maintainers.md") text = text.replace(/Этот файл[^\n]*/g, "");
  ok(!/utm_|yclid|gclid/i.test(text), "tracking/UTM found in " + rel);
  ok(!/Telegram|WhatsApp|t\.me\/|wa\.me\//i.test(text), "forbidden messenger mention in " + rel);
  // Датированные выпуски индекса (index/YYYY-MM/*) — первоисточник бренда: цитата
  // «Индекс импорта из Китая — …» допустима только в собственном выпуске.
  const isMonthlyIndexRelease = rel.startsWith("index/") && /^index\/\d{4}-\d{2}\/(index\.json|index\.csv|press-release\.md)$/.test(rel);
  if (!brandAllowed.has(path.normalize(file)) && !isMonthlyIndexRelease) {
    ok(!/Веселов|в-авто\.рф|695005920149/i.test(text), "brand/ИП mention outside allowed files in " + rel);
  }
}
// Only allowed workflow/validator technical forbidden-channel mentions are checked as text; service docs explicitly state they are not used.
for (const file of ["service-models/README.md", "operators/verified-maintainers.md", "mcp/README.md"]) {
  ok(/не используются|без сторонних/.test(read(file)), "allowed channel note should explicitly exclude third-party messengers in " + file);
}
ok(/max.ru|MAX/.test(read("service-models/README.md")), "service models must mention MAX");
ok(!/рекламн[а-я]* клише|лучший в мире|№1|номер 1/i.test(read("README.md")), "advertising cliché in README");

if (failed) { console.error("validate-data: " + failed + " failure(s)"); process.exit(1); }
console.log("validate-data: ok — datasets, structure, license and anti-spam rules passed");

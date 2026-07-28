// Injects IndiaMART-confirmed prices into products.ts
// Run from project root: node scripts/add-prices.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(root, "src/lib/data/products.ts");
let src = readFileSync(file, "utf8");

// Map slug → confirmed IndiaMART price string
const PRICES = {
  // Critical Care
  "cardiac-multipara-monitor":       "₹90,000",
  "electric-suction-machine":        "₹25,000",
  "ward-vacuum-unit":                "₹10,000",
  "philips-defibrillator-machine":   "₹3,50,000",
  "bpl-5-para-monitor":              "₹1,00,000",

  // Radiology
  "1-5t-imported-mri-machine":       "₹3,00,00,000",
  "ge-vivid-ultrasound-machine":     "₹15,00,000",

  // Cardiology
  "omron-blood-pressure-monitor":    "₹3,000",
  "single-head-stethoscope":         "₹7,000",
  "siemens-artis-zee-cath-lab":      "₹1,50,00,000",

  // Respiratory
  "o2-concentrator-machine":         "₹60,000",
  "rtm-oxygen-flow-meter":           "₹5,000",

  // Operation Theater
  "medical-anesthesia-machine":      "₹10,00,000",
  "theater-suction-trolley":         "₹15,000",
  "foot-operated-suction-machine":   "₹22,000",
  "laryngoscope-blade-set":          "₹7,000",
  "surgical-cautery-machine":        "₹75,000",
  "head-light-source":               "₹1,50,000",
  "hydraulic-ot-table":              "₹3,00,000",

  // Neonatology
  "octbebe-baby-warmer":             "₹50,000",
  "led-phototherapy-unit":           "₹40,000",

  // Endoscopy
  "black-endoscopy-gastroscope":     "₹5,00,000",

  // Sterilisation
  "cssd-autoclave-machine":          "₹30,000",
  "bd-310-syringe-needle-destroyer": "₹5,000",

  // Urology
  "laser-lithotripsy-unit":          "₹35,00,000",

  // Nephrology
  "sws-dialysis-machine":            "₹8,00,000",

  // Mobility
  "aluminum-folding-stretcher":      "₹6,000",
};

let injected = 0;

for (const [slug, price] of Object.entries(PRICES)) {
  // Find the product block for this slug and insert price after brand:
  const pattern = new RegExp(
    `(  \\{\\r?\\n    slug: "${slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}",\\r?\\n    name: "[^"]+",\\r?\\n    brand: "[^"]+",)`,
    "g"
  );
  const newSrc = src.replace(pattern, `$1\n    price: "${price}",`);
  if (newSrc !== src) {
    src = newSrc;
    injected++;
    console.log(`✓ ${slug}: ${price}`);
  } else {
    console.warn(`⚠ No match for slug: ${slug}`);
  }
}

writeFileSync(file, src, "utf8");
console.log(`\nInjected prices into ${injected} products.`);

// Verify
const final = readFileSync(file, "utf8");
const priceCount = (final.match(/  price:/g) || []).length;
console.log(`Total products with price field: ${priceCount}`);

// Repairs the duplicate-product-block in products.ts and appends 13 new products.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(root, "src/lib/data/products.ts");
const content = readFileSync(file, "utf8");

// The first `export function getProduct` starts at 26343.
// Everything before that is the type def + 25 correct products + `];\r\n\r\n`.
// Strip the trailing `];\r\n\r\n` to get just the 25-product array content (no closing).
const fnPos = content.indexOf("export function getProduct");
const arrayClose = content.lastIndexOf("];\r\n", fnPos) + 3; // char just after `];`
// Actually use the simpler slice: keep up to (but not including) `];\r\n\r\nexport function`
const head = content.slice(0, fnPos - 6); // removes the trailing `];\r\n\r\n`

const newProducts = `
  // ─── NEPHROLOGY ──────────────────────────────────────────────────────────
  {
    slug: "sws-dialysis-machine",
    name: "SWS Dialysis Machine",
    brand: "SWS",
    category: "Nephrology",
    tagline: "SWS Model 400 HD dialysis machine — dual blood pump, volumetric UF.",
    description:
      "SWS Model 400 haemodialysis machine with HD mode, dual blood pump, volumetric UF control and heat-plus-chemical disinfection. 230 V AC. Suitable for dialysis units in hospitals and standalone kidney care centres.",
    highlights: ["SWS Model 400", "Dual blood pump", "Volumetric UF", "Heat + chem disinfection"],
    applications: ["Dialysis unit", "Nephrology ward", "Critical care dialysis"],
    specs: [
      { label: "Brand", value: "SWS" },
      { label: "Model", value: "400" },
      { label: "Operation mode", value: "HD" },
      { label: "Blood pump count", value: "Dual pump" },
      { label: "UF control type", value: "Volumetric" },
      { label: "Disinfection", value: "Heat plus chem" },
      { label: "Power supply", value: "230 V AC" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },

  // ─── ADDITIONAL CRITICAL CARE ────────────────────────────────────────────
  {
    slug: "philips-defibrillator-machine",
    name: "Philips Defibrillator Machine",
    brand: "Philips",
    category: "Critical Care",
    tagline: "Philips HeartStart MRx monophasic defibrillator with ECG/SpO₂/CO₂.",
    description:
      "Philips HeartStart MRx defibrillator with Manual & AED mode, 150 J monophasic energy, built-in ECG/SpO₂/CO₂ monitoring and DXL 12-lead ECG algorithm with STEMI decision support. AC and battery powered.",
    highlights: ["Manual & AED", "150 J monophasic", "ECG/SpO₂/CO₂", "STEMI support"],
    applications: ["Emergency", "ICU", "Cardiac ward", "Ambulance"],
    specs: [
      { label: "Brand", value: "Philips" },
      { label: "Energy type", value: "Monophasic" },
      { label: "Mode", value: "Manual & AED" },
      { label: "Monitor type", value: "Defib with monitor" },
      { label: "Energy range", value: "150 J" },
      { label: "Power source", value: "AC & battery" },
      { label: "Monitor parameters", value: "ECG · SpO₂ · CO₂" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },
  {
    slug: "bpl-5-para-monitor",
    name: "BPL 5 Para Monitor",
    brand: "BPL",
    category: "Critical Care",
    tagline: "BPL 5-para cardiac monitor — 12.1-inch touch, 3-hour battery, iCARE OT.",
    description:
      "BPL 5-parameter cardiac multipara monitor with 12.1-inch touch screen, 5-lead ECG, SpO₂, NIBP, respiration and temperature. 3-hour battery backup, portable mounting, LAN connectivity and iCARE OT support.",
    highlights: ["BPL brand", "12.1-inch touch", "3-hour battery", "iCARE OT ready"],
    applications: ["ICU", "HDU", "OT", "Post-op ward"],
    specs: [
      { label: "Brand", value: "BPL" },
      { label: "Monitor type", value: "Cardiac + Multipara" },
      { label: "Parameters", value: "5 Para" },
      { label: "Lead type", value: "5 Lead" },
      { label: "Screen size", value: "12.1 inch" },
      { label: "Battery backup", value: "3 Hour" },
      { label: "Mounting", value: "Portable" },
      { label: "Usage area", value: "ICU" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },

  // ─── ADDITIONAL CARDIOLOGY ───────────────────────────────────────────────
  {
    slug: "omron-blood-pressure-monitor",
    name: "Omron Blood Pressure Monitor",
    brand: "Omron",
    category: "Cardiology",
    tagline: "Omron upper-arm semi-automatic BP monitor — 360 memory, Bluetooth.",
    description:
      "Omron digital upper-arm blood pressure monitor with semi-automatic measurement, 42 cm IntelliWrap cuff, 360-reading memory, hypertension indicator, irregular heartbeat detection and Bluetooth connectivity.",
    highlights: ["Omron brand", "360 memory readings", "IntelliWrap cuff", "Bluetooth"],
    applications: ["OPD", "Cardiology clinic", "Home care", "Screening camps"],
    specs: [
      { label: "Brand", value: "Omron" },
      { label: "Cuff type", value: "Upper Arm" },
      { label: "Measurement mode", value: "Semi Automatic" },
      { label: "BP classification", value: "Clinic Use" },
      { label: "Cuff size", value: "42 cm" },
      { label: "Memory readings", value: "360 R" },
      { label: "Power source", value: "Battery + Adapter" },
    ],
    hero: { accent: "#0846c2", tint: "rgba(8,70,194,0.10)" },
  },
  {
    slug: "single-head-stethoscope",
    name: "Single Head Stethoscope",
    brand: "Assorted OEM",
    category: "Cardiology",
    tagline: "Adult single-head stainless-steel stethoscope — latex free, 60 cm.",
    description:
      "Adult single-head stethoscope with stainless-steel chestpiece, 60 cm single-lumen grey tube and latex-free construction. Clinic and OPD standard. MOQ 10 pieces.",
    highlights: ["Stainless steel", "Latex free", "60 cm tube", "Single head"],
    applications: ["OPD", "General medicine", "Cardiology", "Nursing"],
    specs: [
      { label: "Chestpiece type", value: "Single Head" },
      { label: "Application", value: "Adult" },
      { label: "Chestpiece material", value: "Stainless Steel" },
      { label: "Tube type", value: "Single Lumen" },
      { label: "Tube length", value: "60 cm" },
      { label: "Tube color", value: "Gray" },
      { label: "Latex free", value: "Yes" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },

  // ─── ADDITIONAL RESPIRATORY ──────────────────────────────────────────────
  {
    slug: "o2-concentrator-machine",
    name: "O2 Concentrator Machine",
    brand: "Assorted OEM",
    category: "Respiratory",
    tagline: "5 LPM portable O₂ concentrator — 95% purity, AC + battery, with nebuliser.",
    description:
      "Portable oxygen concentrator delivering 5 LPM of continuous-flow oxygen at 95% purity. AC + battery dual power, 230 V AC input, with nebuliser attachment. For home oxygen therapy and step-down units.",
    highlights: ["5 LPM output", "95% O₂ purity", "AC + Battery", "With nebuliser"],
    applications: ["Home O₂ therapy", "COPD management", "Step-down unit", "Small clinic"],
    specs: [
      { label: "Oxygen flow rate", value: "5 LPM" },
      { label: "Operation type", value: "Continuous Flow" },
      { label: "Mounting type", value: "Portable" },
      { label: "Oxygen concentration", value: "95%" },
      { label: "Power source", value: "AC + Battery" },
      { label: "Input power", value: "230 V AC" },
      { label: "With nebuliser", value: "Yes" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },
  {
    slug: "rtm-oxygen-flow-meter",
    name: "RTM Oxygen Flow Meter",
    brand: "RTM",
    category: "Respiratory",
    tagline: "RTM wall-mount brass O₂ flowmeter with humidifier — 15 LPM, float type.",
    description:
      "RTM wall-mounted brass-body oxygen flowmeter with polycarbonate tube, float-type scale, up to 15 LPM flow range, 5-bar working pressure and integrated humidifier bottle. Standard hospital-pipeline fitting. MOQ 10.",
    highlights: ["RTM brand", "15 LPM range", "Brass body", "Wall mount"],
    applications: ["General ward", "ICU", "OT", "Pipeline oxygen"],
    specs: [
      { label: "Brand", value: "RTM" },
      { label: "Flow range", value: "15 LPM" },
      { label: "Mounting type", value: "Wall Mount" },
      { label: "Bottle type", value: "With Humidifier" },
      { label: "Body material", value: "Brass" },
      { label: "Tube material", value: "Polycarbonate" },
      { label: "Working pressure", value: "5 bar" },
      { label: "Scale type", value: "Float Type" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },

  // ─── ADDITIONAL OPERATION THEATER ────────────────────────────────────────
  {
    slug: "surgical-cautery-machine",
    name: "Surgical Cautery Machine",
    brand: "Basco India",
    category: "Operation Theater",
    tagline: "300 W monopolar electrocautery — cut + coag, table top, foot switch.",
    description:
      "Basco India 300 W monopolar electrosurgical unit with cut + coag modes, rotary-knob power control, table-top form factor and foot-switch operation. For general surgery OTs.",
    highlights: ["300 W output", "Cut + Coag", "Monopolar", "Foot switch"],
    applications: ["General surgery OT", "Laparoscopy", "Gynaecology OT"],
    specs: [
      { label: "Machine type", value: "Electrocautery" },
      { label: "Output power", value: "300 W" },
      { label: "Application", value: "General surgery" },
      { label: "Mode type", value: "Cut + Coag" },
      { label: "Pole type", value: "Monopolar" },
      { label: "Power control", value: "Rotary knob" },
      { label: "Portability", value: "Table top" },
      { label: "Foot switch", value: "Yes" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },
  {
    slug: "head-light-source",
    name: "Head Light Source",
    brand: "Assorted OEM",
    category: "Operation Theater",
    tagline: "50 W LED light source for laparoscopy and endoscopy — Storz, dual port.",
    description:
      "LED light source delivering 50 W at 5000 K colour temperature for laparoscopy and endoscopy. Storz fibre-optic connector, dual port, manual-knob brightness control, 220 V AC, mobile stand.",
    highlights: ["50 W LED", "5000 K", "Storz connector", "Dual port"],
    applications: ["Laparoscopy OT", "Endoscopy suite", "ENT surgery"],
    specs: [
      { label: "Light technology", value: "LED" },
      { label: "Power output", value: "50 W" },
      { label: "Application", value: "Laparoscopy, Endoscopy" },
      { label: "Colour temperature", value: "5000 K" },
      { label: "Brightness control", value: "Manual Knob" },
      { label: "Input voltage", value: "220 V AC" },
      { label: "Fibre connector", value: "Storz" },
      { label: "No of ports", value: "Dual Port" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },
  {
    slug: "hydraulic-ot-table",
    name: "Hydraulic OT Table",
    brand: "Assorted OEM",
    category: "Operation Theater",
    tagline: "Electro-hydraulic OT table — 1900 mm, 250 kg, SS top, 30° Trendelenburg.",
    description:
      "Electro-hydraulic general-surgery OT table with 1900 mm SS tabletop, 520 mm width, 250 kg patient load, 700–950 mm height range and 30° Trendelenburg tilt. Standard fitment for new OT setups.",
    highlights: ["Electro hydraulic", "250 kg load", "SS top", "30° Trendelenburg"],
    applications: ["General surgery OT", "Orthopaedic OT", "Gynaecology OT"],
    specs: [
      { label: "Table type", value: "General surgery" },
      { label: "Actuation type", value: "Electro hydraulic" },
      { label: "Table top length", value: "1900 mm" },
      { label: "Max patient load", value: "250 kg" },
      { label: "Table top width", value: "520 mm" },
      { label: "Top material", value: "SS top" },
      { label: "Height range", value: "700 – 950 mm" },
      { label: "Trendelenburg", value: "30 deg" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },

  // ─── ADDITIONAL NEONATOLOGY ──────────────────────────────────────────────
  {
    slug: "led-phototherapy-unit",
    name: "LED Phototherapy Unit",
    brand: "Assorted OEM",
    category: "Neonatology",
    tagline: "4-lamp LED phototherapy unit for neonatal jaundice — 15 µW/cm²/nm.",
    description:
      "Mobile-stand LED phototherapy unit for neonatal hyperbilirubinaemia. 4 LED lamps at 470 nm wavelength, 15 µW/cm²/nm irradiance, manual height adjust, digital timer and LED display.",
    highlights: ["4-lamp LED", "470 nm wavelength", "Digital timer", "Mobile stand"],
    applications: ["NICU neonatal jaundice", "Postnatal ward", "Maternity unit"],
    specs: [
      { label: "Light source", value: "LED" },
      { label: "Mounting type", value: "Mobile stand" },
      { label: "Irradiance", value: "15 µW/cm²/nm" },
      { label: "No of lamps", value: "4 lamp" },
      { label: "Wavelength range", value: "470 nm" },
      { label: "Height adjust", value: "Manual adjust" },
      { label: "Timer", value: "Digital timer" },
      { label: "Display type", value: "LED display" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },

  // ─── ADDITIONAL STERILISATION ────────────────────────────────────────────
  {
    slug: "bd-310-syringe-needle-destroyer",
    name: "BD 310 Syringe Needle Destroyer",
    brand: "BD",
    category: "Sterilisation",
    tagline: "BD 310 electric needle destroyer — 22 G, 1 L container, 15 W.",
    description:
      "BD 310 electric-and-battery syringe needle destroyer for safe disposal of 22 G needles. ABS body, 1-litre collection container, 15 W, 230 V AC. Eliminates needle-stick injury at point of care. MOQ 10.",
    highlights: ["BD brand", "Electric + battery", "22 G capacity", "1 L container"],
    applications: ["Wards", "OPD", "Injection rooms", "Nursing stations"],
    specs: [
      { label: "Brand", value: "BD" },
      { label: "Operation type", value: "Electric + Battery" },
      { label: "Cut capacity", value: "1 Needle" },
      { label: "Needle size", value: "22 Gauge" },
      { label: "Disposal type", value: "Cut Only" },
      { label: "Container volume", value: "1 L" },
      { label: "Body material", value: "ABS" },
      { label: "Power rating", value: "15 W" },
      { label: "Power supply", value: "230 V AC" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },

  // ─── ADDITIONAL MOBILITY ─────────────────────────────────────────────────
  {
    slug: "aluminum-folding-stretcher",
    name: "Aluminum Folding Stretcher",
    brand: "Assorted OEM",
    category: "Mobility",
    tagline: "Two-fold aluminium stretcher — 100 kg, nylon bed, safety belt, 1800 mm.",
    description:
      "Two-fold aluminium-frame folding stretcher with nylon bed, safety belt, 100 kg load and 1800 mm open length. Lightweight, no wheels. Colour: orange. MOQ 10 pieces.",
    highlights: ["Aluminium frame", "100 kg capacity", "Safety belt", "Two-fold 1800 mm"],
    applications: ["Patient transport", "Emergency response", "Ambulance", "Field use"],
    specs: [
      { label: "Frame material", value: "Aluminium" },
      { label: "Fold type", value: "Two fold" },
      { label: "Load capacity", value: "100 kg" },
      { label: "Bed material", value: "Nylon" },
      { label: "With wheels", value: "No" },
      { label: "With safety belt", value: "Yes" },
      { label: "Open length", value: "1800 mm" },
      { label: "Colour", value: "Orange" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },
`;

const tail = `\n];\n\nexport function getProduct(slug: string) {\n  return products.find((p) => p.slug === slug);\n}\n`;

const fixed = head + newProducts + tail;
writeFileSync(file, fixed, "utf8");

// Verify
const verifyContent = readFileSync(file, "utf8");
const occurrences = (verifyContent.match(/export function getProduct/g) || []).length;
const slugCount = (verifyContent.match(/slug:/g) || []).length;
console.log(`✓ getProduct occurrences: ${occurrences} (should be 1)`);
console.log(`✓ Product slugs: ${slugCount} (should be 38)`);

// Completely rewrites departments.ts with correct clean content.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(root, "src/lib/data/departments.ts");

const content = `export type Department = {
  slug: string;
  name: string;
  short: string;
  description: string;
  equipment: string[];
  x: number; // 0..100 hotspot on the hospital SVG
  y: number;
};

export const departments: Department[] = [
  {
    slug: "critical-care",
    name: "Critical Care",
    short: "Ventilators, monitors, defibrillators & suction.",
    description:
      "Everything an ICU or HDU needs — invasive ventilators, BPL 5 Para monitors, Philips defibrillator, syringe pumps, electric suction and rail-mounted ward vacuum. Supplied, installed and serviced from Pune.",
    equipment: ["Invasive ICU Ventilator", "Cardiac Multipara Monitor", "BPL 5 Para Monitor", "Philips Defibrillator Machine", "Sternmed Infusion Syringe Pump", "Electric Suction Machine", "Ward Vacuum Unit"],
    x: 13,
    y: 25,
  },
  {
    slug: "radiology",
    name: "Radiology & Imaging",
    short: "CT, MRI, Ultrasound and C-Arm.",
    description:
      "Practical imaging for hospitals and diagnostic centres. 16-slice refurbished CT, GE Signa HDxt 1.5T MRI, GE Vivid portable ultrasound and mobile C-arm — all with installation and operator training.",
    equipment: ["16 Slice CT Machine (Refurbished)", "1.5T Imported MRI Machine", "GE Vivid Ultrasound Machine", "C-Arm Machine"],
    x: 37,
    y: 25,
  },
  {
    slug: "cardiology",
    name: "Cardiology",
    short: "ECG, BP monitors, stethoscopes and cath lab.",
    description:
      "From the Omron BP monitor and single-head stethoscope every OPD reaches for, to the BPL 12-lead ECG and Siemens Artis Zee floor-mounted cath lab for interventional cardiology.",
    equipment: ["BPL ECG Machine", "Omron Blood Pressure Monitor", "Single Head Stethoscope", "Siemens Artis Zee Cath Lab"],
    x: 62,
    y: 25,
  },
  {
    slug: "respiratory-care",
    name: "Respiratory Care",
    short: "BiPAP, O2 concentrator, nebulisers and flowmeters.",
    description:
      "End-to-end respiratory therapy — ResMed Lumis 150 BiPAP, O2 concentrator, Philips nebulisers, RTM and BPC oxygen flowmeters and CBMTC humidifier bottles.",
    equipment: ["ResMed Lumis 150 BiPAP", "O2 Concentrator Machine", "Philips Nebulizer Machine", "RTM Oxygen Flow Meter", "BPC Oxygen Flowmeter", "CBMTC Humidifier Bottle"],
    x: 87,
    y: 25,
  },
  {
    slug: "operation-theater",
    name: "Operation Theater",
    short: "Anaesthesia, cautery, OT table, suction & light.",
    description:
      "Everything the OT team needs — anaesthesia machine, 300 W surgical cautery, electro-hydraulic OT table, LED head light source, theater suction trolley, foot suction and Macintosh laryngoscope blade sets.",
    equipment: ["Medical Anesthesia Machine", "Surgical Cautery Machine", "Hydraulic OT Table", "Head Light Source", "Theater Suction Trolley", "Foot Operated Suction Machine", "Laryngoscope Blade Set"],
    x: 13,
    y: 62,
  },
  {
    slug: "maternity-nicu",
    name: "Maternity & NICU",
    short: "Fetal monitor, baby warmer and phototherapy.",
    description:
      "Bionet FC700 fetal monitor for labour rooms, Octbebe closed-care microprocessor baby warmer for the NICU, and 4-lamp LED phototherapy unit for neonatal jaundice.",
    equipment: ["Bionet FC700 Fetal Monitor", "Oct Bebe Baby Warmer", "LED Phototherapy Unit"],
    x: 37,
    y: 62,
  },
  {
    slug: "endoscopy-urology-nephrology",
    name: "Endoscopy, Urology & Nephrology",
    short: "Gastroscope, laser lithotripsy and dialysis.",
    description:
      "Video HD gastroscope for upper GI endoscopy, 200 W laser lithotripsy for kidney-stone fragmentation, and SWS Model 400 HD dialysis machine for nephrology units.",
    equipment: ["Black Endoscopy Gastroscope", "Laser Lithotripsy Unit", "SWS Dialysis Machine"],
    x: 62,
    y: 62,
  },
  {
    slug: "sterilisation-mobility",
    name: "Sterilisation & Mobility",
    short: "Autoclave, needle destroyer, stretcher, wheelchair.",
    description:
      "100-litre fully-automatic CSSD autoclave, BD 310 needle destroyer for safe sharps disposal, aluminium folding stretcher for patient transport, and hospital-grade manual folding wheelchairs.",
    equipment: ["CSSD Autoclave Machine", "BD 310 Syringe Needle Destroyer", "Aluminum Folding Stretcher", "Manual Folding Wheelchair"],
    x: 87,
    y: 62,
  },
];

export function getDepartment(slug: string) {
  return departments.find((d) => d.slug === slug);
}
`;

writeFileSync(file, content, "utf8");
const verify = content.match(/  slug: "([^"]+)"/g) || [];
console.log(`✓ Department slugs: ${verify.length} (should be 8)`);
verify.forEach(s => console.log(' ', s));

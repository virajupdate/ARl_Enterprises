export type Product = {
  slug: string;
  name: string;
  brand: string;
  price?: string; // IndiaMART listed price — omit when not published (shows "Get Best Quote")
  category:
    | "Critical Care"
    | "Radiology"
    | "Cardiology"
    | "Respiratory"
    | "Operation Theater"
    | "Maternity"
    | "Neonatology"
    | "Endoscopy"
    | "Sterilisation"
    | "Urology"
    | "Nephrology"
    | "Mobility"
    | "Physiotherapy"
    | "Ward & OPD";
  tagline: string;
  description: string;
  highlights: string[];
  applications: string[];
  specs: { label: string; value: string }[];
  hero: { accent: string; tint: string };
  /**
   * Optional real product photo (path under /public, e.g. "/products/ct.jpg").
   * When omitted, a category illustration is rendered instead.
   */
  image?: string;
};

export const products: Product[] = [
  // ─── CRITICAL CARE ───────────────────────────────────────────────────────
  {
    slug: "invasive-icu-ventilator",
    name: "Invasive ICU Ventilator",
    brand: "Leading Indian & imported OEMs",
    price: "₹5,00,000",
    category: "Critical Care",
    tagline: "Adult & paediatric invasive ventilation for round-the-clock ICUs.",
    description:
      "A tidal-volume-controlled invasive ventilator engineered for adult and paediatric ICU use. Multiple modes, colour touch display and hot-swap battery keep therapy uninterrupted through shift changes and power events.",
    highlights: ["Adult + Paediatric", "PBW tidal volume", "Multiple modes", "Battery backup"],
    applications: ["ICU", "HDU", "Post-op recovery", "Transport"],
    specs: [
      { label: "Patient category", value: "Adult & Paediatric" },
      { label: "Tidal volume", value: "PBW (predicted body weight)" },
      { label: "Respiratory rate", value: "16 breaths / min (default)" },
      { label: "Modes", value: "VC · PC · SIMV · PSV · CPAP · NIV" },
      { label: "Display", value: "Colour touch, real-time waveforms" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },
  {
    slug: "sternmed-infusion-syringe-pump",
    name: "Sternmed Infusion Syringe Pump",
    brand: "Sternmed",
    price: "₹32,000",
    category: "Critical Care",
    tagline: "Accurate micro-infusion for ICU, NICU and paediatric use.",
    description:
      "Sternmed infusion syringe pump with a wide flow range, KVO, bolus and occlusion detection with audio-visual alarms. Battery backup and a lock-mode keep therapy running safely, shift after shift.",
    highlights: ["Wide flow range", "Occlusion alarms", "KVO / Bolus", "Battery backup"],
    applications: ["ICU", "NICU", "Paediatrics", "Oncology"],
    specs: [
      { label: "Flow accuracy", value: "±2% (typical)" },
      { label: "Syringe sizes", value: "10 / 20 / 30 / 50 ml" },
      { label: "Alarms", value: "Occlusion · End-of-syringe · Low battery" },
      { label: "Battery", value: "Rechargeable internal" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },
  {
    slug: "cardiac-multipara-monitor",
    name: "Cardiac Multipara Monitor",
    brand: "Assorted OEM",
    price: "₹90,000",
    category: "Critical Care",
    tagline: "5-lead cardiac multipara monitor for ICU and HDU use.",
    description:
      "Portable cardiac multipara monitor displaying ECG, SpO₂, NIBP, respiration and temperature on a 17-inch colour screen. LAN connectivity for central-station integration, 2-hour battery backup for transport.",
    highlights: ["5 Lead ECG", "17-inch display", "2-hour battery", "LAN connectivity"],
    applications: ["ICU", "HDU", "Post-op", "Emergency"],
    specs: [
      { label: "Monitor type", value: "Cardiac" },
      { label: "Parameters", value: "Multipara" },
      { label: "Lead type", value: "5 Lead" },
      { label: "Screen size", value: "17 inch" },
      { label: "Battery backup", value: "2 Hour" },
      { label: "Mounting", value: "Portable" },
      { label: "Usage area", value: "ICU" },
      { label: "Connectivity", value: "LAN" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },
  {
    slug: "electric-suction-machine",
    name: "Electric Suction Machine",
    brand: "Assorted OEM",
    price: "₹25,000",
    category: "Critical Care",
    tagline: "Portable electric suction for wards, ICUs and bedside procedures.",
    description:
      "Oil-free compressor-driven portable suction machine suitable for ENT, surgical and general ward-side procedures. Polycarbonate jar, 0.09 MPa max vacuum and 30 L/min flow rate make it a dependable daily workhorse.",
    highlights: ["Oil-free pump", "0.09 MPa vacuum", "Portable", "Polycarbonate jar"],
    applications: ["Wards", "ICU", "ENT", "Post-op"],
    specs: [
      { label: "Unit type", value: "Portable" },
      { label: "Max vacuum", value: "0.09 MPa" },
      { label: "Flow rate", value: "30 L/min" },
      { label: "Pump type", value: "Oil free" },
      { label: "Jar capacity", value: "2 L x 1" },
      { label: "Power input", value: "220 V AC" },
      { label: "Jar material", value: "Polycarbonate" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },
  {
    slug: "ward-vacuum-unit",
    name: "Ward Vacuum Unit",
    brand: "Assorted OEM",
    price: "₹10,000",
    category: "Critical Care",
    tagline: "Rail-mounted ward vacuum unit with regulator for continuous suction.",
    description:
      "Rail-mounted ward vacuum unit with regulator for continuous bedside drainage in general wards. 600 ml polycarbonate jar, quick-connect outlet and adjustable vacuum control for safe, controlled aspiration.",
    highlights: ["Rail mounted", "With regulator", "Quick connect", "600 ml jar"],
    applications: ["General ward", "ENT", "Drainage", "Post-op"],
    specs: [
      { label: "Unit type", value: "Rail Mounted" },
      { label: "Vacuum control", value: "With Regulator" },
      { label: "Jar capacity", value: "600 ml" },
      { label: "Jar material", value: "Polycarbonate" },
      { label: "Application area", value: "Ward" },
      { label: "Outlet port", value: "Quick Connect" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },

  // ─── RADIOLOGY & IMAGING ─────────────────────────────────────────────────
  {
    slug: "16-slice-ct-machine",
    name: "16 Slice CT Machine (Refurbished)",
    brand: "GE Healthcare",
    price: "₹90,00,000",
    category: "Radiology",
    tagline: "Certified refurbished GE CT — 4 / 8 / 16 / 32-slice configurations, hospital-grade imaging on a smaller budget.",
    description:
      "Fully refurbished imported GE CT scanner range — CT/e and HiSpeed single-slice, LightSpeed and BrightSpeed 4/8/16-slice, Revolution ACT 4/8/16-slice and Optima 520 16/32-slice — supplied with installation, site preparation and operator training. Higher-slice systems (up to 64-slice) sourced on request. Ideal for growing diagnostic centres, tier-2 / tier-3 hospitals and radiology start-ups that need dependable imaging without a new-unit price tag.",
    highlights: ["4 / 8 / 16 / 32-slice options", "Refurbished", "Installation + training", "Warranty"],
    applications: ["Diagnostic centre", "Hospital", "Trauma unit"],
    specs: [
      { label: "Slices per rotation", value: "4 / 8 / 16 / 32 (model dependent)" },
      { label: "Condition", value: "Certified refurbished, imported" },
      { label: "Warranty", value: "Included — please ask" },
      { label: "Bundle", value: "Site prep · installation · training" },
      { label: "Configurations", value: "CT/e · HiSpeed · LightSpeed · BrightSpeed · Revolution ACT · Optima 520" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },
  {
    slug: "1-5t-imported-mri-machine",
    name: "1.5T Imported MRI Machine",
    brand: "GE Healthcare",
    price: "₹3,00,00,000",
    category: "Radiology",
    tagline: "GE Signa HDxt 1.5T superconducting MRI — new, Pan India supply.",
    description:
      "GE Signa HDxt 1.5T superconducting open-bore MRI machine, supplied new with full installation and operator training. Available in 3.0T configuration also — please enquire. We also source Siemens (Verio 3T, Essenza 1.5T, Avanto 1.5T), GE Signa Excite 1.5T/HD 1.5T and Hitachi Airis Mate 0.2T systems.",
    highlights: ["GE Signa HDxt", "1.5T / 3.0T", "Open bore", "Multi-brand sourcing"],
    applications: ["Radiology dept.", "Diagnostic centre", "Multi-speciality hospital"],
    specs: [
      { label: "Magnet strength", value: "1.5T" },
      { label: "System model", value: "Signa HDxt" },
      { label: "Bore type", value: "Open" },
      { label: "Magnet type", value: "Superconducting" },
      { label: "System condition", value: "New" },
      { label: "Table load", value: "200 kg" },
      { label: "Site location", value: "Pan India" },
      { label: "Other brands sourced", value: "Siemens · Hitachi" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },
  {
    slug: "ge-vivid-ultrasound-machine",
    name: "GE Vivid Ultrasound Machine",
    brand: "GE Healthcare",
    price: "₹15,00,000",
    category: "Radiology",
    tagline: "GE Vivid portable ultrasound with Color + PW Doppler, 2 probes.",
    description:
      "GE Vivid series portable ultrasound machine for general imaging. Color and pulsed-wave Doppler, 2-probe configuration, supplied new. Suitable for abdominal, OB-Gyn, vascular and cardiac screening. Compact handheld and premium cart-based multi-probe systems also available on request.",
    highlights: ["GE Vivid series", "Color + PW Doppler", "2 probes", "Portable, new"],
    applications: ["Radiology", "OB-Gyn", "Vascular", "Cardiac screening"],
    specs: [
      { label: "Model series", value: "Vivid" },
      { label: "System type", value: "Portable" },
      { label: "Doppler mode", value: "Color + PW" },
      { label: "Clinical use", value: "General imaging" },
      { label: "Probe count", value: "2 probe" },
      { label: "Condition", value: "New" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },
  {
    slug: "c-arm-machine",
    name: "C-Arm Machine",
    brand: "Siemens / Philips / Allenger",
    price: "₹7,00,000",
    category: "Radiology",
    tagline: "Mobile fluoroscopy C-arm for OT and orthopaedic use.",
    description:
      "Mobile C-arm imaging system for intra-operative fluoroscopy — ideal for orthopaedic, trauma, urology and pain-management procedures. Sourced from Siemens, Philips and Allenger, available in new and certified-refurbished configurations.",
    highlights: ["Mobile", "Intra-op", "Orthopaedic-ready", "New / refurbished"],
    applications: ["OT", "Orthopaedics", "Trauma", "Cath lab"],
    specs: [
      { label: "Type", value: "Mobile C-arm" },
      { label: "Use", value: "Fluoroscopy · Cine" },
      { label: "Brands available", value: "Siemens · Philips · Allenger" },
      { label: "Options", value: "New / certified refurbished" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },

  // ─── CARDIOLOGY ───────────────────────────────────────────────────────────
  {
    slug: "bpl-ecg-machine",
    name: "BPL ECG Machine",
    brand: "BPL",
    price: "₹95,000",
    category: "Cardiology",
    tagline: "Trusted 12-lead ECG from India's most-installed cardiology brand.",
    description:
      "BPL 12-lead ECG machine with clear thermal printing, one-touch acquisition and long paper-roll capacity — a workhorse for OPDs, cardiac wards and community screening camps. Contec and GE MAC models also available.",
    highlights: ["12-lead", "Thermal printer", "One-touch", "OPD-ready"],
    applications: ["OPD", "Cardiology", "Screening camps", "Emergency"],
    specs: [
      { label: "Leads", value: "12" },
      { label: "Printer", value: "Thermal, high-resolution" },
      { label: "Interpretation", value: "Built-in (model dependent)" },
    ],
    hero: { accent: "#0846c2", tint: "rgba(8,70,194,0.10)" },
  },
  {
    slug: "siemens-artis-zee-cath-lab",
    name: "Siemens Artis Zee Cath Lab",
    brand: "Siemens",
    price: "₹1,50,00,000",
    category: "Cardiology",
    tagline: "Floor-mounted cath lab for cardiac, vascular and interventional procedures.",
    description:
      "Siemens Artis Zee floor-mounted catheterisation laboratory for cardiac and vascular interventional procedures. Pan India supply and installation. Ideal for tertiary care hospitals and cardiac centres.",
    highlights: ["Siemens Artis Zee", "Floor mounted", "Pan India", "Cardiac + vascular"],
    applications: ["Cardiac cath lab", "Vascular surgery", "Interventional radiology"],
    specs: [
      { label: "Brand", value: "Siemens" },
      { label: "Model", value: "Artis Zee" },
      { label: "Geographic coverage", value: "Pan India" },
      { label: "Modality", value: "Cath Lab" },
      { label: "Usage", value: "Hospital" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },

  // ─── RESPIRATORY CARE ────────────────────────────────────────────────────
  {
    slug: "resmed-lumis-150-bipap",
    name: "ResMed Lumis 150 BiPAP",
    brand: "ResMed",
    price: "₹45,000",
    category: "Respiratory",
    tagline: "Non-invasive ventilation for COPD, OSA and respiratory insufficiency.",
    description:
      "ResMed Lumis 150 delivers non-invasive bilevel ventilation with iVAPS for chronic respiratory insufficiency. AirView-ready for remote patient monitoring, humidifier-ready for comfortable overnight use.",
    highlights: ["iVAPS mode", "AirView remote", "Humidifier-ready", "Whisper quiet"],
    applications: ["Home NIV", "Sleep clinic", "Step-down unit"],
    specs: [
      { label: "Modes", value: "S · S/T · T · PAC · CPAP · iVAPS" },
      { label: "Pressure", value: "3 – 25 cm H₂O" },
      { label: "Connectivity", value: "AirView / cellular (optional)" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },
  {
    slug: "philips-nebulizer-machine",
    name: "Philips Nebulizer Machine",
    brand: "Philips",
    price: "₹20,000",
    category: "Respiratory",
    tagline: "Compressor nebuliser for home and clinic respiratory therapy.",
    description:
      "Reliable Philips compressor nebuliser delivering fine, consistent aerosols for asthma, COPD and paediatric respiratory therapy. Quiet operation, quick set-up and easy-to-clean parts.",
    highlights: ["Fine mist", "Quiet", "Easy to clean", "Home & clinic"],
    applications: ["Home care", "Paediatrics", "Clinics", "Wards"],
    specs: [
      { label: "Type", value: "Compressor nebuliser" },
      { label: "Use", value: "Adult & Paediatric" },
      { label: "Kit", value: "Mask · Mouthpiece · Tubing" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },
  {
    slug: "bpc-oxygen-flowmeter",
    name: "BPC Oxygen Flowmeter",
    brand: "BPC",
    price: "₹3,000",
    category: "Respiratory",
    tagline: "Precision medical-oxygen flowmeter for wards and ICUs.",
    description:
      "BPC medical-oxygen flowmeter with a clear rotameter scale for accurate O₂ delivery in wards, ICUs and operating theatres. Pairs with the CBMTC humidifier bottle for humidified oxygen therapy.",
    highlights: ["Clear scale", "Accurate", "Standard fittings", "Field-proven"],
    applications: ["Ward", "ICU", "OT", "Emergency"],
    specs: [
      { label: "Gas", value: "Medical oxygen (O₂)" },
      { label: "Fitting", value: "Pin-index / NIST (please specify)" },
      { label: "Humidifier", value: "CBMTC bottle compatible" },
    ],
    hero: { accent: "#0846c2", tint: "rgba(8,70,194,0.10)" },
  },
  {
    slug: "cbmtc-humidifier-bottle",
    name: "CBMTC Humidifier Bottle",
    brand: "CBMTC",
    price: "₹1,200",
    category: "Respiratory",
    tagline: "Reusable humidifier bottle for oxygen therapy delivery.",
    description:
      "Autoclavable humidifier bottle used with oxygen flowmeters to condition dry medical oxygen for patient comfort. Graduated, leak-proof and compatible with standard flowmeter connectors.",
    highlights: ["Autoclavable", "Leak-proof", "Graduated", "Standard fit"],
    applications: ["Wards", "OT", "Home oxygen therapy"],
    specs: [
      { label: "Material", value: "Autoclavable polycarbonate" },
      { label: "Capacity", value: "Graduated, standard fill" },
      { label: "Compatibility", value: "BPC-style flowmeters" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },

  // ─── OPERATION THEATER ───────────────────────────────────────────────────
  {
    slug: "medical-anesthesia-machine",
    name: "Medical Anesthesia Machine",
    brand: "Assorted OEM",
    price: "₹10,00,000",
    category: "Operation Theater",
    tagline: "Basic Boyles anesthesia workstation with integrated ventilator.",
    description:
      "Basic Boyles adult anesthesia machine with integrated ventilator, double vaporizer slots, 2-gas supply lines and semi-closed breathing system. Suitable for general surgical OTs in hospitals of all sizes.",
    highlights: ["Basic Boyles", "Integrated ventilator", "Double vaporizer", "Semi-closed circuit"],
    applications: ["General surgery OT", "Orthopaedic OT", "Gynaecology OT"],
    specs: [
      { label: "Machine type", value: "Basic Boyles" },
      { label: "Patient type", value: "Adult" },
      { label: "Ventilator type", value: "Integrated" },
      { label: "No of gas lines", value: "2 gas" },
      { label: "Vaporizer slots", value: "Double" },
      { label: "Breathing system", value: "Semi closed" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },
  {
    slug: "theater-suction-trolley",
    name: "Theater Suction Trolley",
    brand: "Assorted OEM",
    price: "₹15,000",
    category: "Operation Theater",
    tagline: "Dual-purpose OT suction trolley with 3 L × 2 polycarbonate jars.",
    description:
      "Stainless-steel 316 dual-purpose theater suction trolley with Venturi-mounted suction and two 3-litre polycarbonate collection jars. Standard OT accessory for surgical fluid management.",
    highlights: ["Dual purpose", "SS 316 frame", "Venturi suction", "3 L × 2 jars"],
    applications: ["General OT", "Gynaecology OT", "Orthopaedic OT"],
    specs: [
      { label: "Trolley type", value: "Dual purpose" },
      { label: "Jar capacity", value: "3 L x 2" },
      { label: "No of jars", value: "2 jar" },
      { label: "Material", value: "SS 316" },
      { label: "Mounted suction", value: "Venturi" },
      { label: "Jar material", value: "Polycarbonate" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },
  {
    slug: "foot-operated-suction-machine",
    name: "Foot Operated Suction Machine",
    brand: "Assorted OEM",
    price: "₹22,000",
    category: "Operation Theater",
    tagline: "Foot-pedal suction machine for OT use — no electricity required.",
    description:
      "Foot-operated suction machine for operating theatre use. Max 500 mmHg vacuum, dual 700 ml polycarbonate collection jars on a stable stand. No electrical connection required — ideal for field and backup scenarios.",
    highlights: ["Foot pedal", "500 mmHg vacuum", "700 ml × 2 jars", "No electricity"],
    applications: ["OT suction", "Field surgery", "Backup suction"],
    specs: [
      { label: "Operation type", value: "Foot pedal" },
      { label: "Max vacuum", value: "500 mmHg" },
      { label: "Jar capacity", value: "700 ml x 2" },
      { label: "Portability", value: "With stand" },
      { label: "Usage", value: "OT" },
      { label: "Jar material", value: "Polycarbonate" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },
  {
    slug: "laryngoscope-blade-set",
    name: "Laryngoscope Blade Set",
    brand: "Scope",
    price: "₹7,000",
    category: "Operation Theater",
    tagline: "Macintosh fiber-optic laryngoscope blade set for adult intubation.",
    description:
      "Stainless-steel Macintosh fiber-optic laryngoscope blade set, size 1, for adult intubation. Single-use sterility. Compatible with standard fiber-optic handles. Minimum order 10 pieces.",
    highlights: ["Macintosh blade", "Fiber optic", "Single use", "Stainless steel"],
    applications: ["Anaesthesia induction", "Emergency intubation", "ICU airway management"],
    specs: [
      { label: "Blade type", value: "Macintosh" },
      { label: "Patient age group", value: "Adult" },
      { label: "Light source type", value: "Fiber Optic" },
      { label: "Blade size", value: "1" },
      { label: "Sterility", value: "Single Use" },
      { label: "Compatibility", value: "Fiber Optic Handle" },
      { label: "Material", value: "Stainless Steel" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },

  // ─── MATERNITY ────────────────────────────────────────────────────────────
  {
    slug: "bionet-fc700-fetal-monitor",
    name: "Bionet FC700 Fetal Monitor",
    brand: "Bionet",
    price: "₹50,000",
    category: "Maternity",
    tagline: "Twin-capable fetal & maternal monitoring for the labour room.",
    description:
      "The Bionet FC700 is a compact fetal & maternal monitor with FHR, TOCO and fetal-movement recording. Widely trusted in labour rooms and maternity wards for reliable CTG traces during antepartum and intrapartum monitoring.",
    highlights: ["FHR + TOCO", "Twin monitoring", "Built-in printer", "Compact"],
    applications: ["Labour room", "Maternity ward", "Antenatal clinic"],
    specs: [
      { label: "Parameters", value: "FHR · TOCO · Fetal movement" },
      { label: "Twin capability", value: "Yes (optional 2nd US probe)" },
      { label: "Printer", value: "Built-in thermal recorder" },
      { label: "Display", value: "Colour LCD" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },

  // ─── NEONATOLOGY ─────────────────────────────────────────────────────────
  {
    slug: "octbebe-baby-warmer",
    name: "Oct Bebe Baby Warmer",
    brand: "Octbebe",
    price: "₹50,000",
    category: "Neonatology",
    tagline: "Closed-care microprocessor baby warmer with LED display and remote.",
    description:
      "Octbebe closed-care infant warmer with microprocessor temperature control, 300 W heater, LED display and motorised height adjustment. Suitable for newborns up to 5 kg. Supplied with remote control.",
    highlights: ["Closed care", "Microprocessor control", "Motorised height", "LED display"],
    applications: ["NICU", "Labour room", "Postnatal ward"],
    specs: [
      { label: "Warmer type", value: "Closed Care" },
      { label: "Control type", value: "Microprocessor" },
      { label: "Heater power", value: "300 W" },
      { label: "Display type", value: "LED" },
      { label: "Height adjust", value: "Motorized" },
      { label: "Baby weight range", value: "5 kg" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },

  // ─── ENDOSCOPY ────────────────────────────────────────────────────────────
  {
    slug: "black-endoscopy-gastroscope",
    name: "Black Endoscopy Gastroscope",
    brand: "Olympus CV compatible",
    price: "₹5,00,000",
    category: "Endoscopy",
    tagline: "Video HD gastroscope — 9 mm, 1100 mm, Olympus CV compatible.",
    description:
      "Video HD endoscopy gastroscope with 9.0 mm outer diameter, 2.8 mm working channel, 1100 mm working length and 120° field of view. Water jet, Olympus CV system compatible. For diagnostic and therapeutic upper GI endoscopy.",
    highlights: ["Video HD", "9 mm outer diameter", "Water jet", "Olympus CV compatible"],
    applications: ["Upper GI endoscopy", "Diagnostic gastroscopy", "Therapeutic procedures"],
    specs: [
      { label: "Imaging type", value: "Video HD" },
      { label: "Outer diameter", value: "9.0 mm" },
      { label: "Working channel", value: "2.8 mm" },
      { label: "Working length", value: "1100 mm" },
      { label: "Field of view", value: "120 deg" },
      { label: "Water jet", value: "Yes" },
      { label: "Compatible system", value: "Olympus CV" },
    ],
    hero: { accent: "#0846c2", tint: "rgba(8,70,194,0.10)" },
  },

  // ─── STERILISATION ───────────────────────────────────────────────────────
  {
    slug: "cssd-autoclave-machine",
    name: "CSSD Autoclave Machine",
    brand: "Assorted OEM",
    price: "₹30,000",
    category: "Sterilisation",
    tagline: "100 L floor-standing fully automatic CSSD autoclave — double door.",
    description:
      "Fully automatic floor-standing CSSD autoclave with 100-litre stainless-steel 304 chamber, double-door design, max temperature 126°C and electric heating. Suitable for hospital central sterile services departments.",
    highlights: ["100 L chamber", "Fully automatic", "SS 304", "Double door"],
    applications: ["CSSD", "OT sterile supply", "Hospital sterilisation"],
    specs: [
      { label: "Chamber volume", value: "100 L" },
      { label: "Mount type", value: "Floor Standing" },
      { label: "Automation grade", value: "Fully Automatic" },
      { label: "Chamber material", value: "Stainless Steel 304" },
      { label: "Max temperature", value: "126 °C" },
      { label: "Door type", value: "Double Door" },
      { label: "Power supply", value: "415 V AC" },
      { label: "Heating mode", value: "Electric" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },

  // ─── UROLOGY ─────────────────────────────────────────────────────────────
  {
    slug: "laser-lithotripsy-unit",
    name: "Laser Lithotripsy Unit",
    brand: "Assorted OEM",
    price: "₹35,00,000",
    category: "Urology",
    tagline: "200 W laser lithotripsy for kidney-stone fragmentation.",
    description:
      "Laser lithotripsy unit for kidney-stone fragmentation using 200 W electromagnetic energy, max pulse energy 1.5 J, with integrated ultrasound and lithotripsy imaging support.",
    highlights: ["200 W laser", "Kidney stones", "1.5 J pulse energy", "US + lithotripsy support"],
    applications: ["Urology OT", "Kidney stone treatment", "Minimally invasive urology"],
    specs: [
      { label: "Technology type", value: "Laser" },
      { label: "Power output", value: "200 W" },
      { label: "Application", value: "Kidney stones" },
      { label: "Energy source", value: "Electromagnetic" },
      { label: "Max pulse energy", value: "1.5 J" },
      { label: "Imaging support", value: "Ultrasound, Lithotripsy" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },

  // ─── MOBILITY ────────────────────────────────────────────────────────────
  {
    slug: "manual-folding-wheelchair",
    name: "Manual Folding Wheelchair",
    brand: "Assorted OEM",
    price: "₹10,000",
    category: "Mobility",
    tagline: "Hospital-grade folding wheelchair for patient transport.",
    description:
      "Sturdy manual folding wheelchair with detachable footrests and puncture-resistant tyres. Built for daily hospital use, easy to fold for transport and storage.",
    highlights: ["Foldable", "Detachable footrests", "Puncture-resistant", "Hospital-grade"],
    applications: ["Ward transport", "OPD", "Home care"],
    specs: [
      { label: "Type", value: "Manual, folding frame" },
      { label: "Load capacity", value: "Standard adult (please confirm)" },
      { label: "Wheels", value: "Puncture-resistant" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },

  // ─── NEPHROLOGY ──────────────────────────────────────────────────────────
  {
    slug: "sws-dialysis-machine",
    name: "SWS Dialysis Machine",
    brand: "SWS",
    price: "₹8,00,000",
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
    price: "₹3,50,000",
    category: "Critical Care",
    tagline: "Philips HeartStart MRx monophasic defibrillator with ECG/SpO₂/CO₂.",
    description:
      "Philips HeartStart MRx defibrillator with Manual & AED mode, 150 J monophasic energy, built-in ECG/SpO₂/CO₂ monitoring and DXL 12-lead ECG algorithm with STEMI decision support. AC and battery powered. BPL and Zoll AED units also available.",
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
    price: "₹1,00,000",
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
    price: "₹3,000",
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
    price: "₹7,000",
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
    price: "₹60,000",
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
    price: "₹5,000",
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
    price: "₹75,000",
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
    price: "₹1,50,000",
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
    price: "₹3,00,000",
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
    price: "₹40,000",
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
    price: "₹5,000",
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
    price: "₹6,000",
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

  // ─── ADDITIONAL RADIOLOGY ────────────────────────────────────────────────
  {
    slug: "digital-x-ray-machine",
    name: "Digital X-Ray Machine",
    brand: "GE / BPL / Siemens",
    category: "Radiology",
    tagline: "Fixed digital radiography system for general diagnostic imaging.",
    description:
      "Ceiling or floor-mounted digital X-ray system for general radiography — chest, skeletal and abdominal imaging. Supplied new or certified refurbished from GE, BPL and Siemens, with installation, shielding guidance and operator training.",
    highlights: ["Digital detector", "New / refurbished", "Multi-brand", "Installation + training"],
    applications: ["Radiology dept.", "OPD", "Diagnostic centre", "Trauma unit"],
    specs: [
      { label: "Imaging type", value: "Digital radiography" },
      { label: "Brands available", value: "GE · BPL · Siemens" },
      { label: "Condition", value: "New / certified refurbished" },
      { label: "Bundle", value: "Site prep · installation · training" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },
  {
    slug: "canon-aplio-i600-ultrasound",
    name: "Canon Aplio i600 Ultrasound",
    brand: "Canon",
    category: "Radiology",
    tagline: "Premium cart-based ultrasound with advanced Doppler imaging.",
    description:
      "Canon Aplio i600 cart-based ultrasound system for abdominal, cardiac, vascular and OB-Gyn imaging — a premium option alongside our GE Vivid range.",
    highlights: ["Canon Aplio i600", "Cart-based", "Colour + PW Doppler", "Multi-application"],
    applications: ["Radiology", "Cardiology", "OB-Gyn", "Vascular"],
    specs: [
      { label: "Brand", value: "Canon" },
      { label: "Model", value: "Aplio i600" },
      { label: "System type", value: "Cart-based" },
      { label: "Doppler mode", value: "Colour + PW" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },

  // ─── ADDITIONAL CARDIOLOGY ───────────────────────────────────────────────
  {
    slug: "philips-allura-fc-cath-lab",
    name: "Philips Allura FC Cath Lab",
    brand: "Philips",
    category: "Cardiology",
    tagline: "Mobile C-arm cath lab for cardiac and vascular interventional procedures.",
    description:
      "Philips Allura FC interventional imaging system for cardiac catheterisation, vascular and peripheral procedures. Supplied with installation and Pan-India delivery, alongside our Siemens Artis Zee floor-mounted option.",
    highlights: ["Philips Allura FC", "Cardiac + vascular", "Pan India", "Certified refurbished"],
    applications: ["Cardiac cath lab", "Vascular surgery", "Interventional radiology"],
    specs: [
      { label: "Brand", value: "Philips" },
      { label: "Model", value: "Allura FC" },
      { label: "Modality", value: "Cath Lab / C-arm" },
      { label: "Geographic coverage", value: "Pan India" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },

  // ─── ADDITIONAL MATERNITY ────────────────────────────────────────────────
  {
    slug: "fetal-doppler",
    name: "Fetal Doppler",
    brand: "Assorted OEM",
    category: "Maternity",
    tagline: "Handheld pocket doppler for quick fetal heart-rate checks.",
    description:
      "Handheld fetal doppler for rapid antenatal FHR checks in OPD and labour-room triage — a lighter companion to our Bionet FC700 fetal monitor for full CTG recording.",
    highlights: ["Handheld", "Digital FHR readout", "Waterproof probe", "OPD-ready"],
    applications: ["Antenatal clinic", "Labour room triage", "Home visits"],
    specs: [
      { label: "Display", value: "Digital LCD, FHR readout" },
      { label: "Probe", value: "2 MHz waterproof" },
      { label: "Power", value: "Rechargeable battery" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },

  // ─── ADDITIONAL RESPIRATORY ──────────────────────────────────────────────
  {
    slug: "respiratory-exerciser",
    name: "Respiratory Exerciser",
    brand: "Assorted OEM",
    category: "Respiratory",
    tagline: "Three-ball incentive spirometer for post-op lung rehabilitation.",
    description:
      "Three-chamber incentive spirometer used to encourage deep breathing and prevent post-operative lung complications. Standard issue for post-surgical wards and chest physiotherapy programmes.",
    highlights: ["3-ball flow indicator", "Post-op recovery", "Reusable mouthpiece", "Lightweight"],
    applications: ["Post-op ward", "Chest physiotherapy", "Home recovery"],
    specs: [
      { label: "Type", value: "Three-ball incentive spirometer" },
      { label: "Use", value: "Adult" },
      { label: "Cleaning", value: "Reusable, washable" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },
  {
    slug: "pulse-oximeter",
    name: "Pulse Oximeter",
    brand: "Assorted OEM",
    category: "Respiratory",
    tagline: "Fingertip pulse oximeter for SpO₂ and pulse-rate spot checks.",
    description:
      "Compact fingertip pulse oximeter for quick SpO₂ and pulse-rate readings at the bedside, in OPD triage or for home monitoring. OLED display, one-button operation.",
    highlights: ["Fingertip design", "OLED display", "One-button", "Home & clinic"],
    applications: ["Ward rounds", "OPD triage", "Home monitoring"],
    specs: [
      { label: "Display", value: "OLED, multi-directional" },
      { label: "Measures", value: "SpO₂ · Pulse rate" },
      { label: "Power", value: "2 x AAA battery" },
    ],
    hero: { accent: "#0846c2", tint: "rgba(8,70,194,0.10)" },
  },
  {
    slug: "oxygen-pressure-regulator",
    name: "Oxygen Pressure Regulator",
    brand: "Assorted OEM",
    category: "Respiratory",
    tagline: "Cylinder-mount pressure regulator for safe oxygen delivery.",
    description:
      "Brass-body pressure regulator for medical-oxygen cylinders, stepping down cylinder pressure to a safe working pressure for flowmeters and ventilators. Standard pin-index cylinder fitting.",
    highlights: ["Cylinder mount", "Brass body", "Pin-index fitting", "Field-proven"],
    applications: ["Ambulance", "Ward oxygen", "Emergency response"],
    specs: [
      { label: "Mounting", value: "Cylinder valve mount" },
      { label: "Body material", value: "Brass" },
      { label: "Fitting", value: "Pin-index" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },
  {
    slug: "vacuum-regulator",
    name: "Vacuum Regulator",
    brand: "Assorted OEM",
    category: "Respiratory",
    tagline: "Wall or cylinder-mount vacuum regulator for suction control.",
    description:
      "Adjustable vacuum regulator for controlled bedside or OT suction, with a clear gauge for precise vacuum-level setting. Pairs with our suction jars and ward vacuum units.",
    highlights: ["Adjustable gauge", "Wall / cylinder mount", "Precise control", "OT & ward use"],
    applications: ["Ward suction", "OT suction", "Ambulance"],
    specs: [
      { label: "Control", value: "Adjustable gauge" },
      { label: "Mounting", value: "Wall / cylinder" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },
  {
    slug: "intelligent-gas-system-ambulance",
    name: "Intelligent Gas System (Ambulance)",
    brand: "Assorted OEM",
    category: "Respiratory",
    tagline: "Dual-cylinder digital gas management panel for ambulances.",
    description:
      "Digital dual-cylinder oxygen management panel for ambulance fit-outs, with automatic changeover between cylinders A and B and a digital pressure readout so crews always know remaining supply.",
    highlights: ["Dual cylinder", "Auto changeover", "Digital readout", "Ambulance-ready"],
    applications: ["Ambulance fit-out", "Patient transport", "Emergency response"],
    specs: [
      { label: "Cylinders managed", value: "2 (A / B)" },
      { label: "Changeover", value: "Automatic" },
      { label: "Readout", value: "Digital pressure display" },
    ],
    hero: { accent: "#0a58f0", tint: "rgba(10,88,240,0.10)" },
  },
  {
    slug: "manual-resuscitator",
    name: "Manual Resuscitator (Ambu Bag)",
    brand: "Assorted OEM",
    category: "Respiratory",
    tagline: "Self-inflating bag-valve-mask for emergency manual ventilation.",
    description:
      "Self-inflating silicone/PVC bag-valve-mask resuscitator for emergency manual ventilation, with an oxygen reservoir bag for high-FiO₂ delivery. Adult and paediatric sizes available.",
    highlights: ["Self-inflating", "O₂ reservoir bag", "Adult & paediatric", "Emergency-ready"],
    applications: ["Emergency", "Ambulance", "OT standby", "CPR"],
    specs: [
      { label: "Sizes", value: "Adult · Paediatric" },
      { label: "Reservoir bag", value: "Included" },
    ],
    hero: { accent: "#3e86ff", tint: "rgba(62,134,255,0.10)" },
  },

  // ─── ADDITIONAL CRITICAL CARE ────────────────────────────────────────────
  {
    slug: "portable-suction-unit",
    name: "Portable Suction Unit",
    brand: "Assorted OEM",
    category: "Critical Care",
    tagline: "Battery-powered portable suction unit for transport and field use.",
    description:
      "Compact battery-powered suction unit for patient transport, ambulances and field use where mains power isn't available. Rechargeable battery keeps it ready for the next call.",
    highlights: ["Battery powered", "Compact", "Transport-ready", "Rechargeable"],
    applications: ["Ambulance", "Patient transport", "Field use"],
    specs: [
      { label: "Power", value: "Rechargeable battery" },
      { label: "Portability", value: "Handheld / compact" },
    ],
    hero: { accent: "#0846c2", tint: "rgba(8,70,194,0.10)" },
  },

  // ─── PHYSIOTHERAPY ───────────────────────────────────────────────────────
  {
    slug: "physiotherapy-equipment-range",
    name: "Physiotherapy Equipment Range",
    brand: "Life Care Systems",
    category: "Physiotherapy",
    tagline: "Full rehab-gym setup — traction units, parallel bars, wall pulleys and more.",
    description:
      "A complete physiotherapy and rehabilitation equipment range for hospital gyms and standalone clinics — cervical & lumbar traction units, parallel bars, wall bars, shoulder wheels, exercise bikes, therapy balls and hand-strengthening sets. Supplied and installed as a full gym fit-out or as individual pieces.",
    highlights: ["Traction units", "Parallel & wall bars", "Shoulder wheel", "Exercise bikes"],
    applications: ["Hospital physiotherapy gym", "Rehabilitation centre", "Sports clinic"],
    specs: [
      { label: "Supplier", value: "Life Care Systems" },
      { label: "Scope", value: "Full gym fit-out or individual items" },
    ],
    hero: { accent: "#6ea6ff", tint: "rgba(110,166,255,0.10)" },
  },

  // ─── WARD & OPD ───────────────────────────────────────────────────────────
  {
    slug: "ward-opd-equipment-range",
    name: "Ward & OPD Equipment Range",
    brand: "SSI",
    category: "Ward & OPD",
    tagline: "IV stands, trolleys, examination tables and stretcher trolleys — SSI range.",
    description:
      "SSI's ward and OPD equipment range — IV/saline stands, linen and cylinder trolleys, kick buckets, foot steps, scrub stations, wall-mount monitor stands, examination and gynae/obstetric couches, and general/hi-low stretcher trolleys. Fit out a full ward or top up individual items.",
    highlights: ["IV stands", "Stretcher trolleys", "Examination tables", "Scrub stations"],
    applications: ["General ward", "OPD", "Labour room", "Nursing station"],
    specs: [
      { label: "Supplier", value: "SSI" },
      { label: "Range", value: "IV stands · trolleys · examination tables · stretcher trolleys" },
    ],
    hero: { accent: "#1c6cff", tint: "rgba(28,108,255,0.10)" },
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Look up a product by its exact display name (used by department equipment lists). */
export function getProductByName(name: string) {
  return products.find((p) => p.name === name);
}

/** Numeric value of a listed price string (e.g. "₹1,50,000" → 150000), or -1 when unpublished. */
function priceValue(price?: string): number {
  if (!price) return -1;
  const digits = price.replace(/[^0-9]/g, "");
  return digits ? Number(digits) : -1;
}

/** Sorts products highest-priced first; items without a published price sort last. */
export function sortByPriceDesc<T extends Pick<Product, "price">>(list: T[]): T[] {
  return [...list].sort((a, b) => priceValue(b.price) - priceValue(a.price));
}


// Fixes duplicate/orphaned content in departments.ts
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(root, "src/lib/data/departments.ts");
const content = readFileSync(file, "utf8");

// Find the closing `];\n\nexport function getDepartment`
// The correct 8 departments close with `];\r\n` before the orphaned data
const fnPos = content.indexOf("export function getDepartment");

// Find the last `];\r\n` before the function
const closePos = content.lastIndexOf("];\r\n", fnPos);
// head = everything up to and including `];\r\n`
const head = content.slice(0, closePos + 4); // +4 for `];\r\n`

const tail = `\nexport function getDepartment(slug: string) {\n  return departments.find((d) => d.slug === slug);\n}\n`;

const fixed = head + tail;
writeFileSync(file, fixed, "utf8");

const verify = readFileSync(file, "utf8");
const fnCount = (verify.match(/export function getDepartment/g) || []).length;
const slugCount = (verify.match(/  slug: /g) || []).length;
console.log(`✓ getDepartment occurrences: ${fnCount} (should be 1)`);
console.log(`✓ Department slugs: ${slugCount} (should be 8)`);

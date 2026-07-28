import { readFileSync } from 'node:fs';
const content = readFileSync('src/lib/data/products.ts', 'utf8');
const lines = content.split('\n');
const slugLines = lines.filter(l => l.trimStart().startsWith('slug:') && l.includes('"'));
slugLines.forEach(l => console.log(l.trim()));
console.log('\nTotal products:', slugLines.length);

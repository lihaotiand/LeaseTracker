import fs from 'fs';
const files = ['src/cli.js','src/store.js','src/utils.js'];
let bad = 0;
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  if (s.includes('\t')) { console.log('tab found in', f); bad++; }
}
if (bad) process.exit(1);
console.log('lint ok');

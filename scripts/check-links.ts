import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(distDir);
let broken = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes('[PENDENT]') || /\bTBD\b/.test(html)) {
    console.error(`Exposed TBD/[PENDENT] in built HTML: ${file}`);
    broken++;
  }
  const matches = html.matchAll(/(?:href|src)="(\/[^"#?]+)"/g);
  for (const m of matches) {
    const ref = m[1];
    if (ref.startsWith('/_astro/') || ref.startsWith('/WEB-SANTA-CRISTINA/')) continue;
    const targetFile = ref.endsWith('/')
      ? path.join(distDir, ref, 'index.html')
      : path.join(distDir, ref);
    if (!fs.existsSync(targetFile)) {
      console.error(`Broken internal link/asset "${ref}" in ${file}`);
      broken++;
    }
  }
}

if (broken > 0) {
  process.exit(1);
}

console.log(`check-links OK: verified ${htmlFiles.length} built HTML pages with 0 broken links and 0 exposed TBDs.`);

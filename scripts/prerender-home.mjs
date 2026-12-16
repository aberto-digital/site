// Copia o texto em português (T.pt, renderizado pelo próprio navegador) para o HTML estático da home,
// para que Google e leitores de IA que não executam JavaScript vejam título, textos e FAQ.
// Uso: node scripts/prerender-home.mjs   (rode de novo sempre que mudar o texto em português)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'index.html');
let html = readFileSync(file, 'utf8');

const browser = await chromium.launch();
const page = await (await browser.newContext({ locale: 'pt-BR' })).newPage();
await page.goto('file://' + file + '?lang=pt');
await page.waitForTimeout(500);
const map = await page.evaluate(() => {
  const o = {};
  document.querySelectorAll('[data-i18n]').forEach(e => { o[e.getAttribute('data-i18n')] = e.innerHTML; });
  return o;
});
await browser.close();

let n = 0;
// só preenche elementos que estão vazios no HTML-fonte: <tag ... data-i18n="k" ...></tag>
html = html.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)(<\/\2>)/g, (m, open, tag, key, close) => {
  if (!(key in map) || map[key] === '' || /^(digita)$/.test(key)) return m;
  n++;
  return open + map[key] + close;
});
writeFileSync(file, html);
console.log('elementos preenchidos:', n);

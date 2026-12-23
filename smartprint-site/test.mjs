// فحوصات قبل النشر على مجلد dist: روابط وصور معطلة، عناوين مكررة، أسعار، وبيانات بحث سليمة.
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
const OUT = new URL('./dist/', import.meta.url).pathname, bad = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const pages = walk(OUT).filter((f) => f.endsWith('.html')), titles = new Map(), descs = new Map();
const exists = (u) => { const p = path.join(OUT, decodeURIComponent(u.split(/[?#]/)[0])); return u.split(/[?#]/)[0] === '/' || (fs.existsSync(p) && fs.statSync(p).isFile()) || fs.existsSync(p + '.html'); };
for (const f of pages) {
  const n = '/' + path.relative(OUT, f), doc = new JSDOM(fs.readFileSync(f, 'utf8')).window.document, fail = (m) => bad.push(n + ': ' + m);
  if (doc.querySelectorAll('h1').length !== 1) fail('h1 count is ' + doc.querySelectorAll('h1').length);
  if (doc.querySelectorAll('head title').length !== 1) fail('page must have one title');
  const t = doc.title, d = doc.querySelector('meta[name=description]')?.content || '';
  if (n !== '/404.html') { if (titles.has(t)) fail('same title as ' + titles.get(t)); titles.set(t, n); if (descs.has(d)) fail('same description as ' + descs.get(d)); descs.set(d, n); }
  if (d.length < 40) fail('short description');
  const ids = [...doc.querySelectorAll('[id]')].map((e) => e.id); ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => fail('duplicate id ' + x));
  for (const a of doc.querySelectorAll('a[href]')) { const h = a.getAttribute('href'); if (h.startsWith('/') && !exists(h)) fail('broken link ' + h); if (a.hasAttribute('data-wa') && !h.startsWith('https://wa.me/')) fail('WhatsApp link not filled'); }
  for (const i of doc.querySelectorAll('img[src], script[src], link[href^="/"]')) { const h = i.getAttribute('src') || i.getAttribute('href'); if (h && !exists(h)) fail('missing file ' + h); }
  for (const i of doc.querySelectorAll('img[srcset]')) for (const s of i.getAttribute('srcset').split(',')) if (!exists(s.trim().split(' ')[0])) fail('missing file ' + s);
  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) { try { JSON.parse(s.textContent); } catch { fail('invalid JSON-LD'); } }
  const text = doc.body.textContent;
  if (/\d[\d,.]*\s*(دينار|د\.ع|IQD|\$|دولار)/.test(text)) fail('a price is shown');
  // رقم الشركة بس مسموح يظهر بالموقع
  for (const m of text.matchAll(/07\d{2}[\s-]?\d{3}[\s-]?\d{4}/g)) if (m[0].replace(/\D/g, '') !== '07808050588') fail('unknown phone number shown');
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('ok:', pages.length, 'pages checked');

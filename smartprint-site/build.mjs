// يبني الموقع كامل بمجلد dist: كل صفحة تنكتب HTML جاهز (نفس اللي يرسمه main.js)، حتى تظهر أسرع ويقراها Google.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';
import sharp from 'sharp';
import { ORIGIN, PAGES, SERVICE_TITLES } from './seo.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, 'dist');
const read = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const write = (f, c) => { const p = path.join(OUT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c); };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cut = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[،:. ]+$/, '') + '…');
const hash = (c) => crypto.createHash('sha1').update(c).digest('hex').slice(0, 10);

fs.rmSync(OUT, { recursive: true, force: true });
for (const d of ['images', 'fonts']) fs.cpSync(path.join(SRC, d), path.join(OUT, d), { recursive: true });
for (const f of ['favicon.ico', 'site.webmanifest']) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));

// بيانات الموقع
const box = {}; new Function('window', read('js/data.js'))(box);
const SITE = box.SITE;
const sections = SITE.sections.filter((s) => s.visible !== false);
const secById = Object.fromEntries(sections.map((s) => [s.id, s]));

// قياسات الصور، ونسخة 480 للموبايل للصور الكبيرة
const dims = {};
await Promise.all(fs.readdirSync(path.join(SRC, 'images')).filter((f) => f.endsWith('.webp')).map(async (f) => {
  const file = path.join(SRC, 'images', f), m = await sharp(file).metadata(), small = m.width >= 700 && f.startsWith('work-');
  dims['/images/' + f] = small ? [m.width, m.height, 1] : [m.width, m.height];
  if (small) await sharp(file).resize({ width: 480 }).webp({ quality: 78 }).toFile(path.join(OUT, 'images', f.replace('.webp', '-480.webp')));
}));

// قائمة الصفحات
const pages = Object.entries(PAGES).map(([url, [title, desc]]) => ({ url, title, desc }));
for (const s of sections) pages.push({ url: '/service/' + s.id, service: s, title: (SERVICE_TITLES[s.id] || s.name) + ' | سمارت برنت', desc: cut(s.desc + ' ' + s.subs.join('، ') + '.', 158) });
for (const p of SITE.projects) {
  const s = secById[p.section], gov = p.governorate ? ' في ' + p.governorate : '';
  pages.push({ url: '/work/' + p.slug, project: p, title: p.title + gov + ' | سمارت برنت', desc: cut(p.title + gov + ' من سمارت برنت. ' + p.description + ' شوف الصور واطلب شغل مثله على واتساب.', 158) });
}

const css = read('css/fonts.css') + read('css/style.css');
const dataJs = read('js/data.js') + '\nwindow.SITE.dims = ' + JSON.stringify(dims) + ';\nwindow.SITE.titles = ' + JSON.stringify(Object.fromEntries(pages.map((p) => [p.url, p.title]))) + ';\n';
const mainJs = read('js/main.js');
write('css/style.css', css); write('js/data.js', dataJs); write('js/main.js', mainJs);
const V = { css: hash(css), data: hash(dataJs), main: hash(mainJs) };

// بيانات منظمة (JSON-LD). بس معلومات مؤكدة من data.js
const B = SITE.brand, ld = (o) => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';
const geo = decodeURIComponent(B.mapUrl).match(/q=([\d.]+),([\d.]+)/);
const business = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': ORIGIN + '/#business', name: 'سمارت برنت', alternateName: 'Smart Print', url: ORIGIN + '/', slogan: B.slogan.replace(/\.$/, ''),
  description: PAGES['/'][1], telephone: '+' + B.whatsapp, logo: ORIGIN + '/images/icon-512.png', image: ORIGIN + '/images/og.jpg', hasMap: B.mapUrl,
  address: { '@type': 'PostalAddress', streetAddress: 'حي ميسان، شارع الشريط', addressLocality: 'النجف الأشرف', addressRegion: 'النجف', addressCountry: 'IQ' },
  ...(geo ? { geo: { '@type': 'GeoCoordinates', latitude: +(+geo[1]).toFixed(5), longitude: +(+geo[2]).toFixed(5) } } : {}),
  areaServed: SITE.governorates.map((name) => ({ '@type': 'AdministrativeArea', name })), sameAs: Object.values(B.social).filter(Boolean),
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '21:00' }]
};
const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['الرئيسية', '/'], ...items].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + u })) });
function structured(p) {
  const out = [business], own = p.url;
  if (own === '/') out.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'سمارت برنت', alternateName: 'Smart Print', url: ORIGIN + '/', inLanguage: 'ar' });
  if (own === '/faq') out.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SITE.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  if (p.service) {
    out.push({ '@context': 'https://schema.org', '@type': 'Service', name: p.service.name, description: p.service.desc, url: ORIGIN + own, provider: { '@id': ORIGIN + '/#business' }, areaServed: { '@type': 'Country', name: 'العراق' }, hasOfferCatalog: { '@type': 'OfferCatalog', name: p.service.name, itemListElement: p.service.subs.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) } });
    out.push(crumbs([['جميع الخدمات', '/services'], [p.service.name, own]]));
  } else if (p.project) {
    const x = p.project, s = secById[x.section];
    out.push({ '@context': 'https://schema.org', '@type': 'CreativeWork', name: x.title, description: x.description, url: ORIGIN + own, image: [x.cover, ...x.images].map((i) => ORIGIN + i), datePublished: x.date, creator: { '@id': ORIGIN + '/#business' } });
    out.push(crumbs([['أعمالنا', '/works'], ...(s ? [[s.name, '/service/' + s.id]] : []), [x.title, own]]));
  } else if (own.startsWith('/area/')) out.push(crumbs([['المحافظات', '/areas'], [p.title.split(' | ')[0], own]]));
  else if (own !== '/') out.push(crumbs([[p.title.split(' | ')[0], own]]));
  return out.map(ld).join('\n');
}
function head(p, notFound) {
  const url = ORIGIN + (p.url === '/' ? '/' : p.url), own = p.project ? p.project.cover : '', img = ORIGIN + (own || '/images/og.jpg'), d = own ? dims[own] : [1200, 630];
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="theme-color" content="#101010">
${notFound ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="سمارت برنت">
<meta property="og:locale" content="ar_IQ">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="${d[0]}">
<meta property="og:image:height" content="${d[1]}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" href="/fonts/cairo-600-900-arabic.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fonts/tajawal-400-arabic.woff2" crossorigin>${p.url === '/' && !notFound ? `\n<link rel="preload" as="image" href="${SITE.hero.image}" fetchpriority="high">` : ''}
<link rel="stylesheet" href="/css/style.css?v=${V.css}">
${notFound ? '' : structured(p)}`;
}

// رسم كل صفحة بنفس كود الموقع
const shell = read('shell.html');
function render(url) {
  const errors = [], vc = new VirtualConsole(); vc.on('jsdomError', (e) => { if (!/Not implemented/.test(e.message)) errors.push(e); });
  const dom = new JSDOM(shell.replace(/<script src=[^>]+><\/script>\n?/g, ''), { url: ORIGIN + url, runScripts: 'outside-only', virtualConsole: vc });
  const w = dom.window; w.PRERENDER = true; w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false });
  w.eval(dataJs); w.eval(mainJs);
  if (errors.length) throw errors[0];
  w.document.querySelectorAll('.reveal').forEach((e) => { if (e.parentNode.id === 'view') e.removeAttribute('class'); });
  w.document.head.querySelectorAll('title').forEach((t) => t.remove()); // العنوان ينكتب مرة وحدة من head()
  return dom.serialize();
}
const finish = (html, p, nf) => html.replace('<!--HEAD-->', () => head(p, nf)).replace('</body>', () => `<script src="/js/data.js?v=${V.data}" defer></script>\n<script src="/js/main.js?v=${V.main}" defer></script>\n</body>`);
for (const p of pages) {
  const html = render(p.url);
  if (html.includes('data-pre="notfound/')) throw new Error('page renders as not found: ' + p.url);
  write(p.url === '/' ? 'index.html' : p.url.slice(1) + '.html', finish(html, p));
}
write('404.html', finish(render('/not-found-page'), { url: '/', title: 'الصفحة غير موجودة | سمارت برنت', desc: 'الرابط اللي فتحته ما موجود بموقع سمارت برنت.' }, true));

const newest = SITE.projects.map((p) => p.date).sort().pop();
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + pages.map((p) => {
  const imgs = p.project ? [p.project.cover, ...p.project.images] : [], mod = p.project ? p.project.date : (p.url === '/works' ? newest : '');
  return `<url><loc>${ORIGIN}${p.url}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}${imgs.map((i) => `<image:image><image:loc>${ORIGIN}${i}</image:loc></image:image>`).join('')}</url>`;
}).join('\n') + '\n</urlset>\n');
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
console.log('built', pages.length, 'pages');

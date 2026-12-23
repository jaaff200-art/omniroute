// يجيب ملفات الموقع من GitHub وقت البناء على Vercel. رقم الإصدار (SITE_REF) ينكتب بملف ref.txt بكل نشر.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const ref = fs.readFileSync('ref.txt', 'utf8').trim();
if (!/^[0-9a-f]{40}$/.test(ref)) throw new Error('ref.txt must hold a full commit id');
const git = (...a) => execFileSync('git', ['-C', '/tmp/site', ...a], { stdio: 'inherit' });
fs.rmSync('/tmp/site', { recursive: true, force: true }); fs.mkdirSync('/tmp/site');
git('init', '-q'); git('remote', 'add', 'origin', 'https://github.com/jaaff200-art/omniroute.git');
git('sparse-checkout', 'set', 'smartprint-site');
git('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', ref); git('checkout', '-q', 'FETCH_HEAD');
for (const f of ['src', 'build.mjs', 'seo.mjs', 'test.mjs', 'package.json', 'package-lock.json']) fs.cpSync('/tmp/site/smartprint-site/' + f, f, { recursive: true });

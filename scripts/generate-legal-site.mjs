#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = join(root, 'legal');
const outDir = join(root, 'legal-site');
const locales = [
  { id: 'en', label: 'English', dir: 'ltr' },
  { id: 'tr', label: 'Türkçe', dir: 'ltr' },
  { id: 'de', label: 'Deutsch', dir: 'ltr' },
  { id: 'fr', label: 'Français', dir: 'ltr' },
  { id: 'ar', label: 'العربية', dir: 'rtl' },
];
const pages = ['privacy', 'terms', 'support'];
const pageTitles = {
  en: { privacy: 'Privacy Policy', terms: 'Terms of Use', support: 'Support' },
  tr: { privacy: 'Gizlilik Politikası', terms: 'Kullanım Koşulları', support: 'Destek' },
  de: { privacy: 'Datenschutzerklärung', terms: 'Nutzungsbedingungen', support: 'Support' },
  fr: { privacy: 'Politique de confidentialité', terms: 'Conditions d’utilisation', support: 'Assistance' },
  ar: { privacy: 'سياسة الخصوصية', terms: 'شروط الاستخدام', support: 'الدعم' },
};

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inline(value) {
  let text = escapeHtml(value);
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(
    /(https?:\/\/[^\s<]+)/g,
    '<a href="$1">$1</a>',
  );
  text = text.replace(/myctrdev@gmail\.com/g, '<a href="mailto:myctrdev@gmail.com">myctrdev@gmail.com</a>');
  return text;
}

function markdownToHtml(markdown) {
  const lines = markdown.split('\n');
  const html = [];
  let inList = false;
  const closeList = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    if (line.startsWith('### ')) {
      closeList();
      html.push(`<h3>${inline(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      closeList();
      html.push(`<h2>${inline(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      closeList();
      html.push(`<h1>${inline(line.slice(2))}</h1>`);
    } else if (line.startsWith('- ')) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${inline(line.slice(2))}</li>`);
    } else {
      closeList();
      html.push(`<p>${inline(line)}</p>`);
    }
  }
  closeList();
  return html.join('\n');
}

function layout({ locale, dir, title, body, homeHref, nav }) {
  return `<!doctype html>
<html lang="${locale}" dir="${dir}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)} — Duskfern</title>
<style>
:root { color-scheme: dark; }
* { box-sizing: border-box; }
body { margin: 0; background: #07111b; color: #eef7f4; font: 16px/1.65 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
main { max-width: 760px; margin: 0 auto; padding: 40px 22px 80px; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 36px; }
.brand { display: flex; align-items: center; gap: 12px; color: #eef7f4; text-decoration: none; font-weight: 700; font-size: 20px; }
.brand-mark { width: 36px; height: 36px; border-radius: 11px; background: linear-gradient(135deg, #0f766e, #0c3d2f); display: inline-flex; align-items: center; justify-content: center; color: #7de8d1; font-weight: 800; letter-spacing: -1px; }
nav { display: flex; flex-wrap: wrap; gap: 8px; }
nav a { color: #a9bfcc; text-decoration: none; padding: 7px 12px; border-radius: 999px; border: 1px solid #22364a; font-size: 14px; }
nav a.active { color: #062019; background: #7de8d1; border-color: #7de8d1; }
.card { background: #0e1b28; border: 1px solid #22364a; border-radius: 22px; padding: 30px; }
h1 { font-size: 34px; line-height: 1.2; margin: 0 0 18px; }
h2 { font-size: 21px; margin: 30px 0 10px; color: #7de8d1; }
h3 { font-size: 17px; margin: 24px 0 8px; }
p, li { color: #c9d9e3; }
a { color: #7de8d1; }
ul { padding-inline-start: 22px; }
.langs { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-top: 20px; }
.langs a { display: block; padding: 16px; border-radius: 16px; border: 1px solid #22364a; background: #0e1b28; text-decoration: none; color: #eef7f4; font-weight: 600; }
.langs a span { display: block; color: #a9bfcc; font-size: 13px; font-weight: 400; margin-top: 2px; }
footer { margin-top: 36px; color: #8298a8; font-size: 13px; text-align: center; }
</style>
</head>
<body>
<main>
<header>
  <a class="brand" href="${homeHref}"><span class="brand-mark">D</span>Duskfern</a>
  <nav>${nav}</nav>
</header>
<section class="card">${body}</section>
<footer>© 2026 Duskfern · MIT License · Audio CC0 1.0</footer>
</main>
</body>
</html>
`;
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const indexCards = locales
  .map(
    (locale) =>
      `<a href="./${locale.id}/">${locale.label}<span>Duskfern legal &amp; support</span></a>`,
  )
  .join('\n');
writeFileSync(
  join(outDir, 'index.html'),
  layout({
    locale: 'en',
    dir: 'ltr',
    title: 'Duskfern Legal & Support',
    homeHref: './',
    nav: '',
    body: `<h1>Duskfern Legal &amp; Support</h1><p>Choose your language to read the privacy policy, terms of use, and support pages for Duskfern.</p><div class="langs">${indexCards}</div>`,
  }),
);

for (const locale of locales) {
  const localeDir = join(outDir, locale.id);
  mkdirSync(localeDir, { recursive: true });
  const navLinks = [
    ...pages.map(
      (page) =>
        `<a href="../${page}/">${escapeHtml(pageTitles[locale.id][page])}</a>`,
    ),
    '<a href="../">Languages</a>',
  ].join('');
  const localeHtml = pages
    .map(
      (page) =>
        `<a href="../${page}/">${escapeHtml(pageTitles[locale.id][page])}<span>Duskfern</span></a>`,
    )
    .join('\n');
  writeFileSync(
    join(localeDir, 'index.html'),
    layout({
      locale: locale.id,
      dir: locale.dir,
      title: 'Duskfern Legal & Support',
      homeHref: './',
      nav: navLinks,
      body: `<h1>Duskfern</h1><p>${locale.id === 'tr' ? 'Yasal ve destek sayfaları' : locale.id === 'de' ? 'Rechtliches und Support' : locale.id === 'fr' ? 'Mentions légales et assistance' : locale.id === 'ar' ? 'الصفحات القانونية والدعم' : 'Legal and support pages'}</p><div class="langs">${localeHtml}</div>`,
    }),
  );
  for (const page of pages) {
    const markdown = readFileSync(join(sourceDir, locale.id, `${page}.md`), 'utf8');
    const pageDir = join(localeDir, page);
    mkdirSync(pageDir, { recursive: true });
    const pageNav = pages
      .map(
        (item) =>
          `<a class="${item === page ? 'active' : ''}" href="../${item}/">${escapeHtml(pageTitles[locale.id][item])}</a>`,
      )
      .concat('<a href="../../">Languages</a>')
      .join('');
    writeFileSync(
      join(pageDir, 'index.html'),
      layout({
        locale: locale.id,
        dir: locale.dir,
        title: pageTitles[locale.id][page],
        homeHref: '../../',
        nav: pageNav,
        body: markdownToHtml(markdown),
      }),
    );
  }
}

console.log(`Generated legal site for ${locales.length} locales in ${outDir}`);

#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const locales = ['en', 'tr', 'de', 'fr', 'ar'];
let failed = false;

function check(condition, message) {
  if (!condition) {
    failed = true;
    console.error(`✗ ${message}`);
  }
}

for (const locale of locales) {
  const file = join(root, 'store', 'metadata', `${locale}.json`);
  const meta = JSON.parse(readFileSync(file, 'utf8'));
  const prefix = `${locale}:`;
  check(meta.locale === locale, `${prefix} locale mismatch`);
  check(meta.appName === 'Duskfern', `${prefix} appName`);
  check(meta.subtitle.length > 0 && meta.subtitle.length <= 30, `${prefix} subtitle too long (${meta.subtitle.length})`);
  check(meta.shortDescription.length > 0 && meta.shortDescription.length <= 80, `${prefix} shortDescription too long`);
  check(meta.promotionalText.length <= 170, `${prefix} promotionalText too long (${meta.promotionalText.length})`);
  check(meta.fullDescription.length >= 400 && meta.fullDescription.length <= 4000, `${prefix} fullDescription length ${meta.fullDescription.length}`);
  check(meta.keywords.length > 0 && meta.keywords.length <= 100, `${prefix} keywords too long (${meta.keywords.length})`);
  check(meta.releaseNotes.length > 0 && meta.releaseNotes.length <= 500, `${prefix} releaseNotes`);
  for (const field of ['supportUrl', 'marketingUrl', 'privacyPolicyUrl', 'termsUrl']) {
    check(meta[field].startsWith('https://'), `${prefix} ${field} must be https`);
  }
  check(meta.category === 'Health & Fitness', `${prefix} category`);
  check(meta.secondaryCategory === 'Lifestyle', `${prefix} secondaryCategory`);
  check(meta.priceUSD === 3.99, `${prefix} priceUSD`);
  check(meta.hasInAppPurchases === false, `${prefix} hasInAppPurchases`);
  check(meta.hasAccounts === false, `${prefix} hasAccounts`);
  check(meta.privacyLabel === 'Data Not Collected', `${prefix} privacyLabel`);
  check(meta.ageRating === '4+', `${prefix} ageRating`);
  check(Array.isArray(meta.screenshots) && meta.screenshots.length === 3, `${prefix} screenshots`);
  for (const shot of meta.screenshots) {
    check(!!shot.id && !!shot.eyebrow && !!shot.title && !!shot.body, `${prefix} screenshot ${shot.id}`);
  }
}

if (failed) {
  process.exit(1);
}
console.log(`Store metadata valid for ${locales.length} locales.`);

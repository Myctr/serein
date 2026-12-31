#!/usr/bin/env node
// Generates paste-ready App Store Connect and Google Play text files from the
// single source of truth in store/metadata/<locale>.json.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const metadataDir = join(root, 'store/metadata');
const outDir = join(root, 'store/submission');
const locales = ['en', 'tr', 'de', 'fr', 'ar'];

let failed = false;
function check(condition, message) {
  if (!condition) {
    failed = true;
    console.error(`✗ ${message}`);
  }
}

function write(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${content}\n`, 'utf8');
}

rmSync(join(outDir, 'app-store'), { recursive: true, force: true });
rmSync(join(outDir, 'google-play'), { recursive: true, force: true });

for (const locale of locales) {
  const meta = JSON.parse(
    readFileSync(join(metadataDir, `${locale}.json`), 'utf8'),
  );
  const prefix = `${locale}:`;

  check(meta.appName.length <= 30, `${prefix} App Store name > 30`);
  check(meta.subtitle.length <= 30, `${prefix} App Store subtitle > 30`);
  check(meta.promotionalText.length <= 170, `${prefix} promotional text > 170`);
  check(meta.fullDescription.length <= 4000, `${prefix} full description > 4000`);
  check(meta.keywords.length <= 100, `${prefix} App Store keywords > 100`);
  check(meta.releaseNotes.length <= 500, `${prefix} Google Play release notes > 500`);
  check(meta.shortDescription.length <= 80, `${prefix} Play short description > 80`);

  const appStoreDir = join(outDir, 'app-store', locale);
  write(join(appStoreDir, '01-name.txt'), meta.appName);
  write(join(appStoreDir, '02-subtitle.txt'), meta.subtitle);
  write(join(appStoreDir, '03-promotional-text.txt'), meta.promotionalText);
  write(join(appStoreDir, '04-description.txt'), meta.fullDescription);
  write(join(appStoreDir, '05-keywords.txt'), meta.keywords);
  write(join(appStoreDir, '06-release-notes.txt'), meta.releaseNotes);
  write(join(appStoreDir, '07-support-url.txt'), meta.supportUrl);
  write(join(appStoreDir, '08-marketing-url.txt'), meta.marketingUrl);
  write(join(appStoreDir, '09-privacy-policy-url.txt'), meta.privacyPolicyUrl);

  const playDir = join(outDir, 'google-play', locale);
  write(join(playDir, '01-title.txt'), meta.appName);
  write(join(playDir, '02-short-description.txt'), meta.shortDescription);
  write(join(playDir, '03-full-description.txt'), meta.fullDescription);
  write(join(playDir, '04-release-notes.txt'), meta.releaseNotes);

  console.log(
    `${locale}: App Store name=${meta.appName.length}/30 subtitle=${meta.subtitle.length}/30 keywords=${meta.keywords.length}/100; Play short=${meta.shortDescription.length}/80`,
  );
}

if (failed) {
  console.error('Store submission generation failed.');
  process.exit(1);
}
console.log(`Generated paste-ready store text files in ${outDir}`);

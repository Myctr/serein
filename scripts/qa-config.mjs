#!/usr/bin/env node
// Verifies the resolved Expo config and native permission surface before a
// store build. Uses `expo config --type introspect` so no native folders or
// credentials are required.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const expoBin = join(
  root,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'expo.cmd' : 'expo',
);

let failed = false;
function check(condition, message) {
  if (condition) {
    console.log(`✓ ${message}`);
  } else {
    failed = true;
    console.error(`✗ ${message}`);
  }
}

const config = JSON.parse(
  execFileSync(expoBin, ['config', '--type', 'introspect', '--json'], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  }),
);
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

check(config.name === 'Duskfern', 'App name is Duskfern');
check(config.slug === 'duskfern', 'Expo slug is duskfern');
check(config.scheme === 'duskfern', 'URL scheme is duskfern');
check(config.version === '1.0.0', 'Version is 1.0.0');
check(config.ios?.bundleIdentifier === 'com.myctrdev.duskfern', 'iOS bundle identifier');
check(config.android?.package === 'com.myctrdev.duskfern', 'Android package name');
check(String(config.ios?.buildNumber) === '1', 'iOS buildNumber is 1');
check(Number(config.android?.versionCode) === 1, 'Android versionCode is 1');

const infoPlist = config.ios?.infoPlist ?? {};
const backgroundModes = infoPlist.UIBackgroundModes ?? [];
check(backgroundModes.includes('audio'), 'iOS declares audio background mode');
check(
  !('NSMicrophoneUsageDescription' in infoPlist),
  'iOS has no microphone usage description',
);
check(
  infoPlist.ITSAppUsesNonExemptEncryption === false,
  'iOS export compliance declares no non-exempt encryption',
);

const permissions = config.android?.permissions ?? [];
check(
  permissions.includes('android.permission.FOREGROUND_SERVICE'),
  'Android requests foreground service permission',
);
check(
  permissions.includes('android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK'),
  'Android requests media playback foreground service permission',
);
check(
  !permissions.includes('android.permission.RECORD_AUDIO'),
  'Android does not request RECORD_AUDIO',
);
check(
  !permissions.some((permission) =>
    /CAMERA|ACCESS_FINE_LOCATION|ACCESS_COARSE_LOCATION|READ_CONTACTS|POST_NOTIFICATIONS/.test(
      permission,
    ),
  ),
  'Android has no camera, location, contacts, or notification permissions',
);

const audioPlugin = (config.plugins ?? []).find(
  (plugin) => Array.isArray(plugin) && plugin[0] === 'expo-audio',
);
const audioPluginOptions = audioPlugin?.[1] ?? {};
check(audioPluginOptions.enableBackgroundPlayback === true, 'expo-audio background playback');
check(audioPluginOptions.microphonePermission === false, 'expo-audio microphone disabled');
check(audioPluginOptions.recordAudioAndroid === false, 'expo-audio Android recording disabled');

const forbiddenDependencies = [
  'expo-in-app-purchases',
  'react-native-iap',
  'react-native-google-mobile-ads',
  'expo-ads-admob',
  'expo-tracking-transparency',
  'expo-notifications',
  'expo-location',
  'expo-contacts',
  'expo-camera',
  '@react-native-firebase/analytics',
  '@sentry/react-native',
];
const dependencies = Object.keys(pkg.dependencies ?? {});
const foundForbidden = forbiddenDependencies.filter((name) =>
  dependencies.includes(name),
);
check(
  foundForbidden.length === 0,
  `No IAP, ads, tracking, or unnecessary permission SDKs${
    foundForbidden.length ? ` (found: ${foundForbidden.join(', ')})` : ''
  }`,
);
check(
  Object.keys(pkg.dependencies ?? {}).some((name) => name === 'expo-audio'),
  'expo-audio is the active audio dependency',
);
check(
  !dependencies.includes('expo-av'),
  'Legacy expo-av is removed',
);

if (failed) {
  console.error('Native config QA failed.');
  process.exit(1);
}
console.log('Native config QA passed.');

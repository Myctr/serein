#!/usr/bin/env node
// macOS-only objective audio QA for Duskfern loops.
// Decodes each AAC loop to 16-bit PCM with afconvert and checks duration, RMS,
// peak, DC offset, and loop-boundary continuity.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const names = [
  'white-noise',
  'pink-noise',
  'rain',
  'ocean',
  'waterfall',
  'waves',
  'fan',
  'underwater',
  'train',
];

function readWav(path) {
  const buffer = readFileSync(path);
  if (buffer.toString('ascii', 0, 4) !== 'RIFF') throw new Error('Not a RIFF file');
  let offset = 12;
  let fmt = null;
  let data = null;
  while (offset + 8 <= buffer.length) {
    const id = buffer.toString('ascii', offset, offset + 4);
    const size = buffer.readUInt32LE(offset + 4);
    const body = offset + 8;
    if (id === 'fmt ') {
      fmt = {
        audioFormat: buffer.readUInt16LE(body),
        channels: buffer.readUInt16LE(body + 2),
        sampleRate: buffer.readUInt32LE(body + 4),
        bitsPerSample: buffer.readUInt16LE(body + 14),
      };
    } else if (id === 'data') {
      data = buffer.subarray(body, body + size);
    }
    offset = body + size + (size % 2);
  }
  if (!fmt || !data) throw new Error('Missing fmt or data chunk');
  const samples = new Int16Array(data.buffer, data.byteOffset, Math.floor(data.length / 2));
  return { fmt, samples };
}

const report = [];
for (const name of names) {
  const input = join(root, 'assets/audio', `${name}.m4a`);
  if (!existsSync(input)) throw new Error(`Missing audio: ${input}`);
  const wav = `/tmp/duskfern-qa-${name}.wav`;
  execFileSync('/usr/bin/afconvert', [input, wav, '-f', 'WAVE', '-d', 'LEI16']);
  const { fmt, samples } = readWav(wav);
  rmSync(wav, { force: true });

  let sumSquares = 0;
  let peak = 0;
  let sum = 0;
  let absDiffSum = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const value = samples[i] / 32768;
    sumSquares += value * value;
    sum += value;
    peak = Math.max(peak, Math.abs(value));
    if (i > 0) absDiffSum += Math.abs(value - samples[i - 1] / 32768);
  }
  const rms = Math.sqrt(sumSquares / samples.length);
  const dc = sum / samples.length;
  const avgAbsDiff = absDiffSum / Math.max(1, samples.length - 1);
  const loopJump = Math.abs(samples[0] - samples[samples.length - 1]) / 32768;
  const duration = samples.length / (fmt.sampleRate * fmt.channels);
  const loopJumpRatio = loopJump / Math.max(avgAbsDiff, 1e-9);
  report.push({
    file: `assets/audio/${name}.m4a`,
    channels: fmt.channels,
    sampleRate: fmt.sampleRate,
    durationSeconds: Number(duration.toFixed(3)),
    rms: Number(rms.toFixed(4)),
    peak: Number(peak.toFixed(4)),
    dcOffset: Number(dc.toFixed(6)),
    loopBoundaryJump: Number(loopJump.toFixed(5)),
    loopJumpRatio: Number(loopJumpRatio.toFixed(2)),
    bytes: readFileSync(input).length,
  });
}

const outDir = join(root, 'docs/qa');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'audio-report.json'), `${JSON.stringify(report, null, 2)}\n`);

const failures = report.filter(
  (item) =>
    Math.abs(item.durationSeconds - 60) > 1 ||
    item.rms < 0.12 ||
    item.rms > 0.26 ||
    item.peak > 0.95 ||
    item.loopJumpRatio > 4,
);
for (const item of report) {
  console.log(
    `${item.file}: ${item.durationSeconds}s, rms=${item.rms}, peak=${item.peak}, loopJump=${item.loopBoundaryJump} (${item.loopJumpRatio}x avg step)`,
  );
}
if (failures.length > 0) {
  console.error(`Audio QA failed for ${failures.map((item) => item.file).join(', ')}`);
  process.exit(1);
}
console.log(`Audio QA passed for ${report.length} loops.`);

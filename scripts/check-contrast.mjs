import { readFile } from 'node:fs/promises';
import { hexToOklab, lmsToLinearSrgb, oklabToLms, readPalette } from '../src/styles/palette.mjs';

const css = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const readHex = readPalette(css);
const pairs = [
  ['text', 'page', 4.5],
  ['text', 'surface', 4.5],
  ['muted', 'page', 4.5],
  ['muted', 'surface', 4.5],
  ['text', 'tint', 4.5],
  ['accent-text', 'page', 4.5],
  ['accent-text', 'surface', 4.5],
  ['primary-text', 'primary-bg', 4.5],
  ['text', 'secondary-bg', 4.5],
  ['focus', 'page', 3],
  ['muted', 'tint', 4.5],
  ['accent-text', 'tint', 4.5],
  ['primary-text', 'primary-hover', 4.5],
  ['text', 'secondary-hover', 4.5],
  ['secondary-border', 'secondary-bg', 3],
  ['focus', 'surface', 3],
  ['focus', 'tint', 3],
];
const segments = [['day', 'twilight-light'], ['twilight-dark', 'night']];
const tokens = new Set(pairs.flatMap(([foreground, background]) => [foreground, background]));
const palettes = new Map(segments.flat().map((anchor) => [anchor, new Map(
  [...tokens].map((token) => {
    const shared = token.startsWith('primary-') || token === 'secondary-bg';
    const name = shared ? token : `${anchor}-${token}`;
    return [token, hexToOklab(readHex(name, anchor))];
  }),
)]));

const dot = ([a, b, c], [x, y, z]) => a * x + b * y + c * z;
function luminance(from, to, mix) {
  const lab = from.map((value, i) => value + (to[i] - value) * mix);
  const lms = oklabToLms.map((row) => dot(row, lab) ** 3);
  const rgb = lmsToLinearSrgb.map((row) => Math.max(0, Math.min(1, dot(row, lms))));
  return dot([0.2126, 0.7152, 0.0722], rgb);
}

let failures = 0;
const minima = segments.map(([start, end]) => {
  const from = palettes.get(start);
  const to = palettes.get(end);
  const ratios = pairs.map(() => Infinity);
  for (let step = 0; step <= 10; step++) {
    const mix = step / 10;
    for (const [i, [foreground, background, minimum]] of pairs.entries()) {
      const a = luminance(from.get(foreground), to.get(foreground), mix);
      const b = luminance(from.get(background), to.get(background), mix);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      ratios[i] = Math.min(ratios[i], ratio);
      if (ratio < minimum) {
        console.error(`FAIL ${start} → ${end} @ ${mix.toFixed(1)}: ${foreground}/${background} ${ratio.toFixed(3)}:1 < ${minimum}:1`);
        failures++;
      }
    }
  }
  return ratios;
});

console.log('最低對比（0.1 步距，含四組錨點）：');
console.log('色彩組合 | 門檻 | day → twilight-light | twilight-dark → night');
for (const [i, [foreground, background, minimum]] of pairs.entries()) {
  console.log(`${foreground}/${background} | ${minimum}:1 | ${minima.map((ratios) => `${ratios[i].toFixed(2)}:1`).join(' | ')}`);
}
const checks = segments.length * 11 * pairs.length;
console.log(failures ? `${failures}/${checks} 項未通過。` : `全部 ${checks} 項通過 WCAG AA。`);
if (failures) process.exitCode = 1;

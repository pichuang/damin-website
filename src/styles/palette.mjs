/** @param {string} css */
export function readPalette(css) {
  const root = css.match(/^:root\s*\{([^}]+)\}/m);
  if (!root) throw new Error('CSS palette is missing its :root declaration.');
  const values = new Map([...root[1].matchAll(/^\s*--([\w-]+):\s*([^;]+);/gm)]
    .map(([, name, value]) => [name, value.trim()]));

  /** @param {string} token */
  return (token, anchor = '') => {
    const seen = new Set();
    let name = token;
    while (!seen.has(name)) {
      seen.add(name);
      const value = values.get(name);
      if (value && /^#[\da-f]{6}$/i.test(value)) return value;
      const ref = value?.match(/^var\(--([\w-]+)\)$/)?.[1];
      if (!ref) break;
      const anchoredRef = `${anchor}-${ref}`;
      name = anchor && values.has(anchoredRef) ? anchoredRef : ref;
    }
    throw new Error(`CSS palette token --${token} must resolve to a six-digit hex color.`);
  };
}

/** @param {string} hex */
export function hexToOklab(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export const oklabToLms = [
  [1, 0.3963377774, 0.2158037573],
  [1, -0.1055613458, -0.0638541728],
  [1, -0.0894841775, -1.291485548],
];

export const lmsToLinearSrgb = [
  [4.0767416621, -3.3077115913, 0.2309699292],
  [-1.2684380046, 2.6097574011, -0.3413193965],
  [-0.0041960863, -0.7034186147, 1.707614701],
];

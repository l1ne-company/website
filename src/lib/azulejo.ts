import { createHash } from 'node:crypto';

const STONE = '#e9e2d0';
const INK = '#3359d9';

const n = (v: number) => String(v).replace(/^(-?)0\./, '$1.');

/** A quarter disc of radius `r` from each of the four corners of a 1×1 tile, as [corner x, corner y, relative path]. */
const quarters = (r: number): [number, number, string][] => [
  [0, 0, `h${n(r)}a${n(r)} ${n(r)} 0 0 1${n(-r)} ${n(r)}z`],
  [1, 0, `v${n(r)}a${n(r)} ${n(r)} 0 0 1${n(-r)}${n(-r)}z`],
  [1, 1, `h${n(-r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)}${n(-r)}z`],
  [0, 1, `v${n(-r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}z`],
];
// The module is a quarter ring: the outer disc with the inner one cut out by the even-odd fill rule.
const OUTER = quarters(1);
const INNER = quarters(0.5);

/**
 * A content address drawn as a tile panel: the SHA-256 of `text`, two bits per tile.
 * Each pair of bits turns one quarter-ring tile to one of its four corners, so the
 * 256-bit hash fills exactly 128 tiles. `count` lays only the first tiles of the panel.
 */
export function tilePanel(text: string, cols: number, count = 128) {
  const hash = createHash('sha256').update(text).digest();
  const rows = Math.ceil(count / cols);
  let tiles = '';
  for (let i = 0; i < count; i++) {
    const turn = (hash[i >> 2] >> (6 - 2 * (i & 3))) & 3;
    const [dx, dy, outer] = OUTER[turn];
    const corner = `M${(i % cols) + dx} ${Math.floor(i / cols) + dy}`;
    tiles += corner + outer + corner + INNER[turn][2];
  }
  let joints = '';
  for (let x = 1; x < cols; x++) joints += `M${x} 0v${rows}`;
  for (let y = 1; y < rows; y++) joints += `M0 ${y}h${cols}`;
  return { hex: hash.toString('hex'), cols, rows, tiles, joints, stone: STONE, ink: INK };
}

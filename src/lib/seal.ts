import { createHash } from 'node:crypto';

/**
 * A text's seal: a small figure ordered around a centre, drawn from the SHA-256 of the text.
 * The hash looks like noise. Repeated four times around a centre, the same bits make a figure
 * that is easy to tell from any other. Returns one quadrant as stroked spokes; the caller turns it four times.
 */
export function seal(text: string) {
  const hash = createHash('sha256').update(text).digest();
  let at = 0;
  const bits = (count: number) => {
    let value = 0;
    for (let i = 0; i < count; i++, at++) value = (value << 1) | ((hash[at >> 3] >> (7 - (at & 7))) & 1);
    return value;
  };
  const n = (v: number) => +v.toFixed(1);
  const spoke = (degrees: number, from: number, to: number) => {
    const a = (degrees * Math.PI) / 180;
    return `M${n(Math.sin(a) * from)} ${n(-Math.cos(a) * from)}L${n(Math.sin(a) * to)} ${n(-Math.cos(a) * to)}`;
  };

  let quadrant = '';
  // Outer ring: six bars a quadrant, four lengths, and for some a detached cap, as on the bars of the mark.
  for (let k = 0; k < 6; k++) {
    const end = 18 + 7 + 5 * bits(2);
    quadrant += spoke(k * 15 + 7.5, 18, end);
    if (bits(1)) quadrant += spoke(k * 15 + 7.5, end + 3, end + 5.5);
  }
  // Inner ring: three shorter bars a quadrant, each one present or not.
  for (let k = 0; k < 3; k++) if (bits(1)) quadrant += spoke(k * 30 + 15, 9.5, 14);

  return { hex: hash.toString('hex'), quadrant, centre: bits(2) };
}

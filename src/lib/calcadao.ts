// Geometry of the hero artwork: the wave of the Copacabana promenade (calçadão), laid in stone
// on the left of the L1NE diagonal and sampled into bars on the right of it.
// Used at build time to render the SVG and in the browser to move the bars, so both draw the same wave.

export const VIEW = { x: 0, y: -70, w: 1440, h: 520 };
const BOTTOM = VIEW.y + VIEW.h;

export const BANDS = 6;
export const BAND_PITCH = 80;
const THICKNESS = 40;
const AMPLITUDE = 30;
const WAVELENGTH = 240;

const BAR_PITCH = 14;
const BAR_WIDTH = 9;
/** Bar tops snap to this grid: the wave is quantized as well as sampled. */
const QUANTUM = 3;
const RIPPLE = 16;
/** Distance right of the diagonal over which the bars start to move. */
const RIPPLE_REACH = 560;

/** dy/dx of the diagonal, the same as in the L1NE mark. */
const SLOPE = 0.7;
const LINE_X0 = VIEW.w / 2 - VIEW.h / SLOPE / 2;
/** x of the diagonal at height y. */
export const lineX = (y: number) => LINE_X0 + (y - VIEW.y) / SLOPE;
export const LINE = { x1: lineX(-46), y1: -46, x2: lineX(BOTTOM), y2: BOTTOM };

const wave = (x: number) => AMPLITUDE * Math.sin((2 * Math.PI * x) / WAVELENGTH);
const n = (v: number) => +v.toFixed(1);

/** The top stone band as a closed path. The other bands are this shape moved down by BAND_PITCH. */
export function stoneBand(): string {
  const step = 16;
  const end = Math.ceil(LINE.x2 / step) * step + step;
  let top = '';
  let bottom = '';
  for (let x = -step; x < end; x += step) {
    const dy = n(wave(x + step) - wave(x));
    top += `l${step} ${dy}`;
    bottom = `l${-step} ${-dy}` + bottom;
  }
  return `M${-step} ${n(wave(-step))}${top}v${THICKNESS}${bottom}z`;
}

/** One path per band: the same wave drawn as bars. `t` (seconds) moves a ripple that grows away from the diagonal. */
export function barBands(t = 0): string[] {
  return Array.from({ length: BANDS }, (_, band) => {
    const y0 = band * BAND_PITCH;
    const edge = lineX(y0 + THICKNESS / 2);
    const first = Math.floor((lineX(y0 - AMPLITUDE) - BAR_WIDTH) / BAR_PITCH);
    let d = '';
    let prev = 0;
    for (let x = first * BAR_PITCH; x < VIEW.w; x += BAR_PITCH) {
      const center = x + BAR_WIDTH / 2;
      const reach = Math.min(1, Math.max(0, (center - edge) / RIPPLE_REACH));
      const ripple = reach * RIPPLE * Math.sin(center / 46 - t * 0.9 + band * 1.3);
      const y = Math.round((y0 + wave(center) + ripple) / QUANTUM) * QUANTUM;
      d += d ? `m${BAR_PITCH} ${y - prev}` : `M${x} ${y}`;
      d += `v${THICKNESS}h${BAR_WIDTH}v${-THICKNESS}z`;
      prev = y;
    }
    return d;
  });
}

/** Joints between the small stones of a Portuguese pavement, as a 24×24 pattern tile. */
export const JOINTS =
  'M0 .5h24M0 6.5h24M0 12.5h24M0 18.5h24M5 0v6.5M11.5 0v6.5M18 0v6.5M2 6.5v6M8.5 6.5v6M15 6.5v6M21 6.5v6M4.5 12.5v6M11 12.5v6M17.5 12.5v6M1.5 18.5v6M7.5 18.5v6M14 18.5v6M20.5 18.5v6';

/** One wavelength of two stacked bands, for strips that repeat the wave horizontally (the footer). */
export const STRIP = { w: WAVELENGTH, h: BAND_PITCH };
export function stripBand(): string {
  const q = WAVELENGTH / 4;
  // Quarter-wave cubic approximation of a sine: control points at 0.3261 and 0.6381 of the quarter.
  const arch = (dx: number, dy: number) =>
    `c${n(dx * 0.3261)} ${n(dy * 0.5122)} ${n(dx * 0.6383)} ${dy} ${dx} ${dy}` +
    `s${n(dx * 0.6739)} ${n(-dy * 0.4878)} ${dx} ${-dy}`;
  const there = arch(q, AMPLITUDE) + arch(q, -AMPLITUDE);
  const back = arch(-q, -AMPLITUDE) + arch(-q, AMPLITUDE);
  return `M0 0${there}v${THICKNESS}${back}z`;
}

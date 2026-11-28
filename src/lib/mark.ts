// Geometry of the l1ne mark, measured from the 400×400 master drawing.
// Twelve bars on one baseline: five short ones that rise, then seven tall ones that fall.
// Three straight cuts run through them and meet in a zigzag. Every piece above a cut is
// narrower than the piece below it, so each bar ends in a detached cap, like the dot on an "i".

const BARS = 12;
const X0 = 47;
const PITCH = 26.45;
const WIDTH = 14;
const BASE = 299;

/** The three cuts, as y at x. `lower` and `top` fall to the right; `upper` rises. */
const lower = (x: number) => 205 + 0.27 * (x - 47);
const upper = (x: number) => 207.5 - 0.272 * (x - 47);
const top = (x: number) => 62.5 + 0.408 * (x - 192);
/** Half the width of each cut. */
const GAP = 1.9;
const FOOT = 3.4;
const CAP = 8.5;
const SHOULDER = 6.5;
const TIP = 6;

/** Colours of the master: purple at the top, blue at the baseline. */
export const PURPLE = '#9900cc';
export const BLUE = '#0000ff';
/** The gradient runs slightly off vertical. Stops: purple, #4d00e5 at 60%, blue. */
export const GRADIENT = { x1: 31.2, y1: 201.2, x2: 50.1, y2: 323.2, mid: '#4d00e5' };

/** Crop of the master that holds the mark, with the baseline as its bottom edge. */
export const VIEW = { x: 40, y: 48, w: 320, h: BASE - 48 };

const n = (v: number) => +v.toFixed(1);
type Edge = (x: number) => number;
/** A four-sided piece between x1 and x2 whose top and bottom edges follow two lines. */
const piece = (x1: number, x2: number, above: Edge, below: Edge) =>
  `M${n(x1)} ${n(above(x1))}L${n(x2)} ${n(above(x2))}V${n(below(x2))}L${n(x1)} ${n(below(x1))}z`;

let bodyPath = '';
let capsPath = '';
/** Each bar as fractions of the tallest: the wide part, the thin part above it, and whether a cap floats on top. */
export const profile: { tall: boolean; body: number; stem: number; cap: boolean }[] = [];
const TALLEST = BASE - (top(X0 + 5 * PITCH + WIDTH) - GAP - TIP);

for (let i = 0; i < BARS; i++) {
  const l = X0 + i * PITCH;
  const r = l + WIDTH;
  const mid = l + WIDTH / 2;
  const tall = i >= 5;
  const underLower: Edge = (x) => lower(x) + GAP;
  const overLower: Edge = (x) => lower(x) - GAP;
  const underUpper: Edge = (x) => upper(x) + GAP;
  const overUpper: Edge = (x) => upper(x) - GAP;

  bodyPath += piece(l, r, underLower, () => BASE);
  bodyPath += piece(l, i ? r : l + 11, (x) => overLower(x) - FOOT, overLower);

  if (i === 0) {
    // The cuts meet inside the first bar, so its cap stays attached.
    bodyPath += piece(l + 1, l + 7, (x) => overUpper(x) - CAP, overLower);
    profile.push({ tall, body: (BASE - (overUpper(mid) - CAP)) / TALLEST, stem: 0, cap: false });
  } else if (!tall) {
    bodyPath += piece(l + 4, l + 10, underUpper, (x) => overLower(x) - FOOT + 0.5);
    capsPath += piece(l + 4, l + 10, (x) => overUpper(x) - CAP, overUpper);
    profile.push({ tall, body: (BASE - lower(mid)) / TALLEST, stem: (lower(mid) - upper(mid)) / TALLEST, cap: true });
  } else {
    const shoulder: Edge = (x) => overUpper(x) - SHOULDER;
    bodyPath += piece(l + 3, r, underUpper, (x) => overLower(x) - FOOT + 0.5);
    if (i < BARS - 1) {
      bodyPath += piece(l + 3, r, shoulder, overUpper);
      bodyPath += piece(r - 6, r, (x) => top(x) + GAP, (x) => shoulder(x) + 0.5);
      capsPath += piece(r - 6, r, (x) => top(x) - GAP - TIP, (x) => top(x) - GAP);
    } else {
      // The top cut meets the upper cut inside the last bar and leaves a wedge.
      capsPath += `M${n(l + 3)} ${n(top(l + 3) - GAP)}L${n(r)} ${n(shoulder(r) - 1)}V${n(top(r) - GAP)}z`;
    }
    const spire = Math.max(0, shoulder(r) - top(r));
    profile.push({ tall, body: (BASE - shoulder(mid)) / TALLEST, stem: spire / TALLEST, cap: true });
  }
}

/** Everything attached to the baseline. */
export const body = bodyPath;
/** The detached caps. */
export const caps = capsPath;

// The cuts as one white line: the top cut, back along the upper cut, forward along the lower cut.
const right = (207.5 + 0.272 * 47 - 62.5 + 0.408 * 192) / (0.408 + 0.272);
const left = 47 + 2.5 / (0.27 + 0.272);
const end = X0 + (BARS - 1) * PITCH + WIDTH + 4;
export const zigzag =
  `M${n(X0 + 5 * PITCH + WIDTH - 9)} ${n(top(X0 + 5 * PITCH + WIDTH - 9))}` +
  `L${n(right)} ${n(top(right))}L${n(left)} ${n(lower(left))}L${n(end)} ${n(lower(end))}`;

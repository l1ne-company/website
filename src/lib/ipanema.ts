// The pavement of the Ipanema promenade, drawn in 1965 by Renato Primavera Marinho:
// a wave made of right angles, in two colours of Portuguese stone.
// Read as columns, it is one rounded box with a rounded square inside, alternately black and
// white, each column half a box out of step with the next. One 250×220 tile repeats it.

export const STONE = '#f4e8d0';
export const TILE = { w: 250, h: 220 };

const COLUMN = TILE.w / 2;
const BOX = 186;
const SQUARE = { x: 24, y: 38, w: 77, h: 110 };
const box = (x: number, y: number) => `<rect x='${x}' y='${y}' width='${COLUMN}' height='${BOX}' rx='30'/>`;
const square = (x: number, y: number) =>
  `<rect x='${x + SQUARE.x}' y='${y + SQUARE.y}' width='${SQUARE.w}' height='${SQUARE.h}' rx='20'/>`;

// Joints between the small stones, as a pattern inside the tile: six stones across, five courses down.
const JOINT_LINES =
  'M0 .5h24M0 6.5h24M0 12.5h24M0 18.5h24M5 0v6.5M11.5 0v6.5M18 0v6.5M2 6.5v6M8.5 6.5v6M15 6.5v6M21 6.5v6M4.5 12.5v6M11 12.5v6M17.5 12.5v6M1.5 18.5v6M7.5 18.5v6M14 18.5v6M20.5 18.5v6';
const stones =
  `<pattern id='s' width='24' height='24' patternUnits='userSpaceOnUse' patternTransform='scale(${+(TILE.w / 144).toFixed(3)} ${+(TILE.h / 120).toFixed(3)})'>` +
  `<rect width='24' height='24' fill='${STONE}'/><path fill='none' stroke='#111416' stroke-opacity='.34' d='${JOINT_LINES}'/></pattern>`;

const tile =
  `<svg fill='#111416' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${TILE.w} ${TILE.h}'>${stones}` +
  `<rect width='${TILE.w}' height='${TILE.h}' fill='url(#s)'/>` +
  `<rect x='${COLUMN}' width='${COLUMN}' height='${TILE.h}'/>` +
  box(0, 0) +
  `<g fill='url(#s)'>${box(COLUMN, TILE.h / 2)}${box(COLUMN, -TILE.h / 2)}${square(0, 0)}</g>` +
  square(COLUMN, TILE.h / 2) +
  square(COLUMN, -TILE.h / 2) +
  `</svg>`;

const dataUrl = (svg: string) =>
  `url("data:image/svg+xml,${svg.replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}")`;

/** A CSS `background-image` value. A tiled background costs one small raster, however wide the promenade is. */
export const PAVEMENT = dataUrl(tile);

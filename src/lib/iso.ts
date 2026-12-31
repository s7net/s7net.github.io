// A fixed view from above for the line drawings: x runs down to the right, y down to the left, z up.
const SCALE = 1.2;
const FLAT = 0.62;
export const TURN = Math.SQRT1_2 * SCALE;
export const TILT = TURN * FLAT;
export const TALL = Math.sqrt(1 - FLAT * FLAT) * SCALE;

/** Where a point of the drawing lands on the screen. */
export const at = (x: number, y: number, z = 0) => [(x - y) * TURN, (x + y) * TILT - z * TALL];
export const poly = (...points: number[][]) => points.map(([x, y, z]) => at(x, y, z).map((n) => n.toFixed(1)).join()).join(" ");

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Repeats a piece of path data at even steps. */
export const rows = (n: number, step: number, line: (offset: number) => string) => range(n).map((i) => line(i * step)).join("");

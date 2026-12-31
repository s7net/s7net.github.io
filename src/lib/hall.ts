// Draws an aisle between two rows of server racks, seen by someone walking down the middle. Units are metres.
const AISLE = 1.45; // half its width
const TALL = 2.5; // a rack
const CEILING = 3.3;
const DEEP = 1.1;
const STEP = 1.15; // from one rack to the next
const NEAR = 0.12;
const FAR = 15;
const UNITS = 15;

const INK = "237,237,237";
const PAPER = "#0a0a0a";

export type Rack = [name: string, color: string];
type View = {
  width: number;
  height: number;
  /** 0 at the first rack, 1 past the door at the end. */
  walked: number;
  seconds: number;
  /** Where the mouse is, from -1 to 1. */
  look: { x: number; y: number };
  door: string;
  font: string;
};

const clamp = (n: number, low = 0, high = 1) => Math.max(low, Math.min(high, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
/** The same number between 0 and 1 for the same input, so the racks look varied but never change. */
const chance = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const ink = (alpha: number) => `rgba(${INK},${clamp(alpha).toFixed(3)})`;

export const drawHall = (c: CanvasRenderingContext2D, racks: Rack[], view: View) => {
  const { width, height, walked, seconds, look, door, font } = view;
  const rowsLong = Math.ceil(racks.length / 2);
  const wall = rowsLong * STEP + 1.4;
  const camera = -3.1 + walked * (wall + 3.6);
  const focal = Math.max(width * 0.4, height * (width < height ? 0.47 : 0.62));
  const eyeX = look.x * 0.22;
  // A slight bob with every step.
  const eyeY = 1.5 - look.y * 0.12 + Math.sin(camera * 4.4) * 0.018;
  const midX = width / 2 - look.x * focal * 0.05;
  const midY = height * 0.47;

  const sx = (x: number, d: number) => midX + ((x - eyeX) * focal) / d;
  const sy = (y: number, d: number) => midY - ((y - eyeY) * focal) / d;
  const fog = (d: number) => clamp(1 - d / FAR) ** 1.5;
  const away = (z: number) => Math.max(NEAR, z - camera);

  const shape = (points: [x: number, y: number, z: number][]) => {
    c.beginPath();
    points.forEach(([x, y, z], i) => {
      const d = away(z);
      if (i) c.lineTo(sx(x, d), sy(y, d));
      else c.moveTo(sx(x, d), sy(y, d));
    });
    c.closePath();
  };
  const line = (x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) => {
    if (z1 - camera < NEAR && z2 - camera < NEAR) return;
    const [a, b] = [away(z1), away(z2)];
    c.moveTo(sx(x1, a), sy(y1, a));
    c.lineTo(sx(x2, b), sy(y2, b));
  };
  /** A flat panel facing the viewer. */
  const panel = (x1: number, y1: number, x2: number, y2: number, z: number) => {
    const d = z - camera;
    c.beginPath();
    c.rect(sx(x1, d), sy(y2, d), sx(x2, d) - sx(x1, d), sy(y1, d) - sy(y2, d));
  };
  const write = (text: string, x: number, y: number, z: number, size: number) => {
    const d = z - camera;
    c.font = `600 ${((size * focal) / d).toFixed(1)}px ${font}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, sx(x, d), sy(y, d));
  };

  c.fillStyle = PAPER;
  c.fillRect(0, 0, width, height);
  c.lineWidth = 1;

  /* ----- floor and ceiling, in slices so they fade with the distance ----- */
  for (let z = Math.floor(Math.min(camera + FAR, wall) / 0.6) * 0.6; z > camera - 0.6; z -= 0.6) {
    const light = fog(Math.max(0.5, z - camera));
    c.strokeStyle = ink(light * 0.2);
    c.beginPath();
    for (let x = -AISLE; x <= AISLE + 0.01; x += AISLE / 2) line(x, 0, z, x, 0, z + 0.6);
    line(-AISLE, 0, z, AISLE, 0, z);
    c.stroke();

    // Cable trays, one over each row.
    c.strokeStyle = ink(light * 0.35);
    c.beginPath();
    for (const side of [-1, 1]) {
      line(side * 0.75, 2.95, z, side * 0.75, 2.95, z + 0.6);
      line(side * 1.15, 2.95, z, side * 1.15, 2.95, z + 0.6);
      line(side * 0.75, 2.95, z, side * 1.15, 2.95, z);
    }
    c.stroke();
  }
  for (let i = Math.ceil(wall / 1.8); i >= -2; i--) {
    const [a, b] = [i * 1.8, i * 1.8 + 1.1];
    if (b - camera < NEAR || b > wall) continue;
    const light = fog(Math.max(0.5, a - camera));
    c.fillStyle = ink(light * 0.85);
    shape([[-0.13, CEILING, a], [0.13, CEILING, a], [0.13, CEILING, b], [-0.13, CEILING, b]]);
    c.fill();
    // Its reflection on the floor.
    c.fillStyle = ink(light * 0.06);
    shape([[-0.3, 0, a], [0.3, 0, a], [0.3, 0, b], [-0.3, 0, b]]);
    c.fill();
  }

  /* ----- the door ----- */
  const toDoor = wall - camera;
  if (toDoor > NEAR) {
    const light = Math.max(0.25, fog(toDoor));
    const open = smooth(clamp((4.6 - toDoor) / 3)) * 0.98;
    const [half, top] = [1.05, 2.25];
    c.fillStyle = "#101010";
    panel(-9, 0, 9, CEILING, wall);
    c.fill();
    c.fillStyle = PAPER;
    panel(-half, 0, half, top, wall);
    c.fill();
    c.strokeStyle = ink(light * 0.9);
    c.stroke();
    for (const side of [-1, 1]) {
      const inner = side * half * open;
      const outer = side * half;
      c.fillStyle = "#191919";
      panel(Math.min(inner, outer), 0, Math.max(inner, outer), top, wall);
      c.fill();
      c.strokeStyle = ink(light * 0.7);
      c.stroke();
      if (open < 0.8) {
        const handle = inner + side * 0.12;
        panel(handle - 0.02, 0.95, handle + 0.02, 1.35, wall);
        c.stroke();
      }
    }
    c.fillStyle = ink(light);
    write(door, 0, 2.6, wall, 0.24);
  }

  /* ----- racks, the far ones first ----- */
  for (let row = rowsLong - 1; row >= 0; row--) {
    const [a, b] = [row * STEP, row * STEP + STEP - 0.05];
    if (b - camera < NEAR) continue;
    const d = Math.max(0.5, a - camera);
    const light = fog(d);
    if (light <= 0) continue;

    for (const side of [-1, 1]) {
      const index = row * 2 + (side > 0 ? 1 : 0);
      if (index >= racks.length) continue;
      const [name, color] = racks[index];
      const x = side * AISLE;

      // The end of the rack, seen before walking in.
      if (a - camera > NEAR) {
        const outside = side * (AISLE + DEEP);
        c.fillStyle = `rgb(${[0, 1, 2].map(() => Math.round(10 + 14 * light)).join()})`;
        panel(Math.min(x, outside), 0, Math.max(x, outside), TALL, a);
        c.fill();
        c.strokeStyle = ink(light * 0.6);
        c.stroke();
      }

      c.fillStyle = `rgb(${[0, 1, 2].map(() => Math.round(10 + 7 * light)).join()})`;
      shape([[x, 0, a], [x, TALL, a], [x, TALL, b], [x, 0, b]]);
      c.fill();
      c.strokeStyle = ink(light * 0.85);
      c.stroke();

      // Servers: a line between each, then vents or drive bays.
      const from = a + 0.09;
      const to = b - 0.09;
      const unit = (TALL - 0.25) / UNITS;
      c.strokeStyle = ink(light * 0.4);
      c.beginPath();
      line(x, 0.12, from, x, TALL - 0.13, from);
      line(x, 0.12, to, x, TALL - 0.13, to);
      for (let u = 0; u <= UNITS; u++) line(x, 0.12 + u * unit, from, x, 0.12 + u * unit, to);
      c.stroke();
      if (d < 8) {
        c.strokeStyle = ink(light * 0.24);
        c.beginPath();
        for (let u = 0; u < UNITS; u++) {
          const y = 0.12 + u * unit;
          const kind = chance(index * 31 + u);
          if (kind > 0.55) for (let n = 0; n < 7; n++) line(x, y + 0.03, from + 0.32 + n * 0.08, x, y + unit - 0.03, from + 0.32 + n * 0.08);
          else if (kind > 0.2) for (const part of [0.35, 0.65]) line(x, y + unit * part, from + 0.3, x, y + unit * part, to - 0.06);
        }
        c.stroke();
      }

      // Status lights. Each blinks at its own pace.
      for (let u = 0; u < UNITS; u++) {
        for (let n = 0; n < 3; n++) {
          const seed = index * 97 + u * 7 + n;
          const z = from + 0.06 + n * 0.065;
          const away = z - camera;
          if (away < NEAR || chance(seed) < 0.25) continue;
          const on = Math.sin(seconds * (1.5 + chance(seed + 1) * 6) + chance(seed + 2) * 6.3) > -0.3;
          const size = clamp((0.017 * focal) / away, 0.8, 9);
          c.fillStyle = n === 0 ? color : "#62c073";
          c.globalAlpha = (on ? 1 : 0.18) * Math.min(1, light * 1.5);
          c.fillRect(sx(x, away) - size / 2, sy(0.12 + (u + 0.5) * unit, away) - size / 2, size, size);
        }
      }
      c.globalAlpha = 1;

      // The name hangs into the aisle, facing the visitor.
      const sign = a - camera;
      if (sign > 0.45) {
        const fade = light * clamp((sign - 0.45) / 0.5);
        const [inner, outer] = [side * (AISLE - 0.78), x];
        c.globalAlpha = Math.min(1, fade * 1.6);
        c.fillStyle = "#141414";
        panel(Math.min(inner, outer), TALL - 0.31, Math.max(inner, outer), TALL - 0.09, a);
        c.fill();
        c.strokeStyle = color;
        c.stroke();
        c.fillStyle = ink(1);
        write(name, (inner + outer) / 2, TALL - 0.205, a, name.length > 11 ? 0.085 : 0.105);
        c.globalAlpha = 1;
      }
    }
  }

  /* ----- data running through the cable trays ----- */
  c.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1;
    const pace = 2.2 + chance(i) * 3;
    const span = wall + 3;
    const z = side > 0 ? ((seconds * pace + chance(i + 40) * span) % span) - 3 : wall - ((seconds * pace + chance(i + 40) * span) % span);
    const end = Math.min(wall, z + 0.5);
    if (z - camera < 0.3 || end < z) continue;
    const x = side * (0.82 + chance(i + 80) * 0.26);
    c.strokeStyle = racks[i % racks.length][1];
    c.globalAlpha = fog(z - camera);
    c.lineWidth = clamp((0.022 * focal) / (z - camera), 1, 5);
    c.beginPath();
    line(x, 2.97, z, x, 2.97, end);
    c.stroke();
  }
  c.globalAlpha = 1;
  c.lineWidth = 1;

  // Through the door, the hall gives way to the next section.
  const gone = smooth(clamp((walked - 0.95) / 0.05));
  if (gone) {
    c.globalAlpha = gone;
    c.fillStyle = PAPER;
    c.fillRect(0, 0, width, height);
    c.globalAlpha = 1;
  }
};

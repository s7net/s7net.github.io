type Point = [x: number, y: number];

const rad = (deg: number) => (deg * Math.PI) / 180;
const list = (points: Point[]) => points.map((p) => p.map((n) => n.toFixed(1)).join()).join(" ");

// The corners of a cube seen from above. Yaw has to stay inside 0-90 degrees, so the same three faces always show.
const corners = (cx: number, cy: number, size: number, yaw: number, pitch: number) => {
  const project = (x: number, y: number, z: number): Point => {
    const depth = -x * Math.sin(rad(yaw)) + z * Math.cos(rad(yaw));
    return [
      cx + size * (x * Math.cos(rad(yaw)) + z * Math.sin(rad(yaw))),
      cy - size * (y * Math.cos(rad(pitch)) - depth * Math.sin(rad(pitch))),
    ];
  };
  return {
    near: project(-1, 1, 1),
    left: project(-1, 1, -1),
    right: project(1, 1, 1),
    back: project(1, 1, -1),
    nearLow: project(-1, -1, 1),
    leftLow: project(-1, -1, -1),
    rightLow: project(1, -1, 1),
    hidden: project(1, -1, -1),
  };
};

type CubeProps = { cx: number; cy: number; size: number; yaw: number; pitch: number };

/** Lights up the faces of a cube in the current fill and stroke colour. */
export const CubeGlow = (props: CubeProps) => {
  const { near, left, right, back, nearLow, leftLow, rightLow } = corners(props.cx, props.cy, props.size, props.yaw, props.pitch);
  return (
    <>
      <polygon points={list([near, left, back, right])} fillOpacity="0.5" />
      <polygon points={list([near, left, leftLow, nearLow])} fillOpacity="0.12" />
      <polygon points={list([near, right, rightLow, nearLow])} fillOpacity="0.28" />
    </>
  );
};

/** The line drawing of the cube. Its hatching is defined once, in the motherboard's SVG. */
export const CubeLines = (props: CubeProps) => {
  const { near, left, right, back, nearLow, leftLow, rightLow, hidden } = corners(props.cx, props.cy, props.size, props.yaw, props.pitch);
  return (
    <>
      <g className="fill-background">
        <polygon points={list([near, left, back, right])} />
        <polygon points={list([near, left, leftLow, nearLow])} />
        <polygon points={list([near, right, rightLow, nearLow])} />
      </g>
      <g className="stroke-foreground/70" strokeLinejoin="round">
        <polygon points={list([near, left, back, right])} fill="url(#hatch-top)" />
        <polygon points={list([near, left, leftLow, nearLow])} fill="url(#hatch-left)" />
        <polygon points={list([near, right, rightLow, nearLow])} className="fill-foreground/10" />
      </g>
      <g className="stroke-foreground/40" strokeDasharray="3 4">
        <path d={`M${hidden}L${back}M${hidden}L${leftLow}M${hidden}L${rightLow}`} />
      </g>
    </>
  );
};

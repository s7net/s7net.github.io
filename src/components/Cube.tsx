import { useEffect, useState, type CSSProperties } from "react";

const CX = 400;
const CY = 166;
const SIZE = 78;
const REST = { yaw: 40, pitch: 32 };

// Each job enters on the left, lights up the cube and leaves on the right.
const jobs = [
  { from: "git push", to: "deployed", color: "#52a8ff" },
  { from: "database", to: "backed up", color: "#ffb224" },
  { from: "domain", to: "SSL issued", color: "#62c073" },
  { from: "server down", to: "alert sent", color: "#ff6166" },
].map((job, i) => {
  const y = 62 + i * 68;
  const mid = CY + (y - CY) * 0.3;
  const curveIn = `H70C230 ${y} 250 ${mid} ${CX} ${mid}`;
  const curveOut = `M${CX} ${mid}C550 ${mid} 570 ${y} 730 ${y}H`;
  return {
    ...job,
    style: { "--job": job.color, "--delay": `${i * 2.5}s` } as CSSProperties,
    rail: `M-1600 ${y}${curveIn}${curveOut}2400`,
    pathIn: `M-60 ${y}${curveIn}`,
    pathOut: `${curveOut}860`,
  };
});

const flow = jobs.map(({ from, to, style, rail, pathIn, pathOut }) => (
  <g key={from} style={style}>
    <path d={rail} className="stroke-border" />
    {[
      { label: from, d: pathIn, beam: "beam-in", node: "node-in" },
      { label: to, d: pathOut, beam: "beam-out", node: "node-out" },
    ].map(({ label, d, beam, node }) => (
      <g key={node}>
        <path d={d} pathLength={100} className={`anim beam ${beam}`} />
        <g className={`anim node ${node}`} style={{ offsetPath: `path("${d}")` }}>
          <circle r="9" fill="var(--job)" opacity="0.2" />
          <circle r="3.5" fill="var(--job)" />
          <text y="-15" textAnchor="middle" className="fill-foreground font-mono text-[19px] sm:text-[13px]">{label}</text>
        </g>
      </g>
    ))}
  </g>
));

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

/** The line drawing of the cube. Its hatching is defined once, in the large cube's SVG. */
export const CubeLines = (props: { cx: number; cy: number; size: number; yaw: number; pitch: number }) => {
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

const Cube = () => {
  const [{ yaw, pitch }, setAngle] = useState(REST);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let target = REST;
    let frame = 0;

    const tick = () => {
      frame = 0;
      setAngle((now) => {
        const next = {
          yaw: now.yaw + (target.yaw - now.yaw) * 0.12,
          pitch: now.pitch + (target.pitch - now.pitch) * 0.12,
        };
        if (Math.abs(target.yaw - next.yaw) + Math.abs(target.pitch - next.pitch) < 0.05) return target;
        frame ||= requestAnimationFrame(tick);
        return next;
      });
    };
    const onMove = (e: PointerEvent) => {
      // Stays inside 0-90 degrees so the same three faces always point at the viewer.
      target = {
        yaw: 45 - (e.clientX / window.innerWidth - 0.5) * 64,
        pitch: 32 + (e.clientY / window.innerHeight - 0.5) * 36,
      };
      frame ||= requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const { near, left, right, back, nearLow, leftLow, rightLow } = corners(CX, CY, SIZE, yaw, pitch);

  return (
    <svg
      viewBox="0 0 800 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className="block h-48 min-[480px]:h-64 w-full overflow-visible fill-none [clip-path:inset(0_-100vw)] sm:h-80"
    >
      <defs>
        <pattern id="hatch-top" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-55)">
          <path d="M0 0V7" className="stroke-foreground/25" />
        </pattern>
        <pattern id="hatch-left" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V4.5" className="stroke-foreground/45" />
        </pattern>
      </defs>

      {flow}

      <CubeLines cx={CX} cy={CY} size={SIZE} yaw={yaw} pitch={pitch} />

      {jobs.map(({ from, style }) => (
        <g key={from} style={style} className="anim flash" stroke="var(--job)" fill="var(--job)" strokeWidth="1.5" strokeLinejoin="round">
          <polygon points={list([near, left, back, right])} fillOpacity="0.5" />
          <polygon points={list([near, left, leftLow, nearLow])} fillOpacity="0.12" />
          <polygon points={list([near, right, rightLow, nearLow])} fillOpacity="0.28" />
        </g>
      ))}

      <g className="hidden fill-muted-foreground font-mono text-[11px] sm:block">
        <path d="M1 14H378M422 14H799M7 10 1 14l6 4M793 10l6 4-6 4" className="fill-none stroke-muted-foreground/60" />
        <text x="400" y="18" textAnchor="middle">800</text>
        <text x={right[0] + 14} y={right[1] - 8}>{Math.round(yaw)}°</text>
        <text x={near[0] + 10} y={nearLow[1] + 18}>{Math.round(pitch)}°</text>
      </g>
    </svg>
  );
};

export default Cube;

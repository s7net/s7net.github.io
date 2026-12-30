import { useEffect, useState } from "react";

const CX = 520;
const CY = 160;
const SIZE = 78;
const REST = { yaw: 40, pitch: 32 };

type Point = [x: number, y: number];

const rad = (deg: number) => (deg * Math.PI) / 180;
const list = (points: Point[]) => points.map((p) => p.map((n) => n.toFixed(1)).join()).join(" ");

// Extends the segment a-b far past both ends, for the construction lines.
const extend = ([ax, ay]: Point, [bx, by]: Point) => {
  const k = 2000 / Math.hypot(bx - ax, by - ay);
  return { x1: ax - (bx - ax) * k, y1: ay - (by - ay) * k, x2: ax + (bx - ax) * k, y2: ay + (by - ay) * k };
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

  const project = (x: number, y: number, z: number): Point => {
    const depth = -x * Math.sin(rad(yaw)) + z * Math.cos(rad(yaw));
    return [
      CX + SIZE * (x * Math.cos(rad(yaw)) + z * Math.sin(rad(yaw))),
      CY - SIZE * (y * Math.cos(rad(pitch)) - depth * Math.sin(rad(pitch))),
    ];
  };

  const near = project(-1, 1, 1);
  const left = project(-1, 1, -1);
  const right = project(1, 1, 1);
  const back = project(1, 1, -1);
  const nearLow = project(-1, -1, 1);
  const leftLow = project(-1, -1, -1);
  const rightLow = project(1, -1, 1);
  const hidden = project(1, -1, -1);

  return (
    <svg
      viewBox="0 0 800 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className="block h-56 w-full overflow-visible fill-none [clip-path:inset(0_-100vw)] sm:h-80"
    >
      <defs>
        <pattern id="hatch-top" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-55)">
          <path d="M0 0V7" className="stroke-foreground/25" />
        </pattern>
        <pattern id="hatch-left" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V4.5" className="stroke-foreground/45" />
        </pattern>
      </defs>

      <g className="stroke-border">
        <line {...extend(near, left)} />
        <line {...extend(near, right)} />
        <line {...extend(nearLow, leftLow)} />
        <line {...extend(nearLow, rightLow)} />
        <line {...extend(near, nearLow)} />
      </g>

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

      <g className="hidden fill-muted-foreground font-mono text-[11px] sm:block">
        <path d="M1 14H378M422 14H799M7 10 1 14l6 4M793 10l6 4-6 4" className="fill-none stroke-muted-foreground/60" />
        <text x="400" y="18" textAnchor="middle">800</text>
        <text x={right[0] + 14} y={right[1] + 4}>{Math.round(yaw)}°</text>
        <text x={near[0] + 10} y={nearLow[1] + 18}>{Math.round(pitch)}°</text>
      </g>
    </svg>
  );
};

export default Cube;

import { useEffect, useRef, useState } from "react";
import { CubeGlow, CubeLines } from "@/components/Cube";

// How far down the page, which side, how far out from the text (0 to 1), size in pixels, and strength of the parallax.
const cubes = [
  { down: 0.05, side: 1, out: 0.45, size: 120, depth: 0.25 },
  { down: 0.14, side: -1, out: 0.6, size: 84, depth: 0.1 },
  { down: 0.25, side: -1, out: 0.35, size: 136, depth: 0.3 },
  { down: 0.36, side: 1, out: 0.65, size: 72, depth: 0.08 },
  { down: 0.45, side: 1, out: 0.4, size: 128, depth: 0.25 },
  { down: 0.53, side: -1, out: 0.65, size: 76, depth: 0.1 },
  { down: 0.61, side: -1, out: 0.4, size: 132, depth: 0.3 },
  { down: 0.69, side: 1, out: 0.6, size: 88, depth: 0.12 },
  { down: 0.78, side: 1, out: 0.4, size: 124, depth: 0.25 },
  { down: 0.86, side: -1, out: 0.55, size: 96, depth: 0.15 },
];

const colors = ["#52a8ff", "#ffb224", "#62c073", "#ff6166", "#bf7af0"];
const clamp = (n: number) => Math.max(-1, Math.min(1, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Small line cubes beside the page. They drift as it scrolls, and light up and face the mouse when it is over them. */
const Floaters = () => {
  const box = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ scroll: 0, middle: 0, page: 0, hover: cubes.map(() => ({ heat: 0, x: 0, y: 0 })) });

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scroll = window.scrollY;
    let frame = 0;
    let mouse: { x: number; y: number } | null = null;
    let hover = cubes.map(() => ({ heat: 0, x: 0, y: 0 }));

    const tick = () => {
      frame = 0;
      const gap = window.scrollY - scroll;
      scroll = Math.abs(gap) < 0.5 ? window.scrollY : scroll + gap * 0.14;
      let moving = false;
      // Measured here because the cubes sit behind the page, where they get no mouse events of their own.
      hover = hover.map((old, i) => {
        const rect = box.current!.children[i].getBoundingClientRect();
        const x = mouse ? (mouse.x - rect.left - rect.width / 2) / (rect.width / 2) : 9;
        const y = mouse ? (mouse.y - rect.top - rect.height / 2) / (rect.height / 2) : 9;
        const over = Math.hypot(x, y) < 1.1;
        const goal = over ? { heat: 1, x: clamp(x), y: clamp(y) } : { heat: 0, x: old.x, y: old.y };
        const next = { heat: mix(old.heat, goal.heat, 0.14), x: mix(old.x, goal.x, 0.2), y: mix(old.y, goal.y, 0.2) };
        if (Math.abs(goal.heat - next.heat) + Math.abs(goal.x - next.x) + Math.abs(goal.y - next.y) < 0.01) return goal;
        moving = true;
        return next;
      });
      setView({ scroll, middle: scroll + window.innerHeight / 2 - (box.current!.getBoundingClientRect().top + window.scrollY), page: box.current!.clientHeight, hover });
      if (scroll !== window.scrollY || moving) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse = { x: e.clientX, y: e.clientY };
      wake();
    };
    const onLeave = () => {
      mouse = null;
      wake();
    };

    if (still) return;
    const resizer = new ResizeObserver(wake);
    resizer.observe(box.current!);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      resizer.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {cubes.map(({ down, side, out, size, depth }, i) => {
        const turn = view.scroll / 380 + i * 1.9;
        const { heat, x: lookX, y: lookY } = view.hover[i];
        const cube = {
          cx: 0,
          cy: 0,
          size: 56,
          yaw: mix(45 + Math.sin(turn) * 36, 45 - lookX * 38, heat),
          pitch: mix(32 + Math.cos(turn * 0.8) * 14, 32 + lookY * 22, heat),
        };
        const drift = view.page && (down * view.page - view.middle) * depth;
        // From the edge of the text column to the edge of the window; on small screens, half outside the window.
        const x = `calc(50% + ${side} * (min(50vw, 400px) + max(0px, 50vw - 400px) * ${out}))`;
        return (
          <svg
            key={down}
            viewBox="-100 -100 200 200"
            className="absolute overflow-visible fill-none opacity-40 lg:opacity-100"
            style={{
              top: `${down * 100}%`,
              left: x,
              width: `clamp(56px, 11vw, ${size}px)`,
              transform: `translate(-50%, -50%) translateY(${drift}px) rotate(${Math.sin(turn * 0.7) * 14 * (1 - heat)}deg) scale(${1 + heat * 0.22})`,
            }}
          >
            <CubeLines {...cube} />
            {heat > 0 && (
              <g opacity={heat} fill={colors[i % colors.length]} stroke={colors[i % colors.length]} strokeWidth="1.5" strokeLinejoin="round">
                <CubeGlow {...cube} />
              </g>
            )}
          </svg>
        );
      })}
    </div>
  );
};

export default Floaters;

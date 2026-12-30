import { useEffect, useRef, useState } from "react";
import { CubeLines } from "@/components/Cube";

// How far down the page, which side, how far out from the text (0 to 1), size in pixels, and strength of the parallax.
const cubes = [
  { down: 0.13, side: 1, out: 0.45, size: 120, depth: 0.25 },
  { down: 0.2, side: -1, out: 0.6, size: 84, depth: 0.1 },
  { down: 0.29, side: -1, out: 0.35, size: 136, depth: 0.3 },
  { down: 0.36, side: 1, out: 0.65, size: 72, depth: 0.08 },
  { down: 0.45, side: 1, out: 0.4, size: 128, depth: 0.25 },
  { down: 0.53, side: -1, out: 0.65, size: 76, depth: 0.1 },
  { down: 0.61, side: -1, out: 0.4, size: 132, depth: 0.3 },
  { down: 0.69, side: 1, out: 0.6, size: 88, depth: 0.12 },
  { down: 0.78, side: 1, out: 0.4, size: 124, depth: 0.25 },
  { down: 0.86, side: -1, out: 0.55, size: 96, depth: 0.15 },
];

/** Small line cubes beside the page. They turn and drift as it scrolls. */
const Floaters = () => {
  const box = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ scroll: 0, middle: 0, page: 0 });

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scroll = window.scrollY;
    let frame = 0;

    const tick = () => {
      frame = 0;
      const gap = window.scrollY - scroll;
      scroll = Math.abs(gap) < 0.5 ? window.scrollY : scroll + gap * 0.14;
      setView({ scroll, middle: scroll + window.innerHeight / 2, page: box.current!.clientHeight });
      if (scroll !== window.scrollY) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };

    if (still) return;
    const resizer = new ResizeObserver(wake);
    resizer.observe(box.current!);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      resizer.disconnect();
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {cubes.map(({ down, side, out, size, depth }, i) => {
        const turn = view.scroll / 380 + i * 1.9;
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
              transform: `translate(-50%, -50%) translateY(${drift}px) rotate(${Math.sin(turn * 0.7) * 14}deg)`,
            }}
          >
            <CubeLines cx={0} cy={0} size={56} yaw={45 + Math.sin(turn) * 36} pitch={32 + Math.cos(turn * 0.8) * 14} />
          </svg>
        );
      })}
    </div>
  );
};

export default Floaters;

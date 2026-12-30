import { useState, type CSSProperties, type PointerEvent } from "react";

const letters = [..."~/AmirHossein"];
const STEP = 76; // width of one letter; the font is monospaced

/** The name across the whole window, drawn like the cube. Letters rise and light up around the mouse. */
const Wordmark = () => {
  const [mouse, setMouse] = useState({ x: 500, y: 64 });
  const [over, setOver] = useState(false);

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse());
    setMouse({ x: point.x, y: point.y });
    setOver(true);
  };

  return (
    <svg
      viewBox="0 0 1000 128"
      aria-hidden
      onPointerMove={onMove}
      onPointerLeave={() => setOver(false)}
      className="block w-full select-none overflow-visible px-2 pt-6 [mask-image:linear-gradient(#000_45%,transparent)] sm:pt-10"
    >
      <defs>
        <radialGradient id="name-light" gradientUnits="userSpaceOnUse" cx={mouse.x} cy={mouse.y} r="230">
          <stop stopColor="#fff" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1000" height="128" fill="transparent" />
      {letters.map((letter, i) => {
        const x = 6 + i * STEP;
        const near = over ? Math.exp(-(((x + STEP / 2 - mouse.x) / 95) ** 2)) : 0;
        return (
          <g
            key={i}
            style={{ "--lift": `${-16 * near}px` } as CSSProperties}
            className="font-mono text-[128px] font-semibold transition-transform duration-300 ease-out motion-safe:[transform:translateY(var(--lift))]"
          >
            {/* The letters are built from overlapping shapes: the solid fill on top of the stroke hides the lines inside them. */}
            <text x={x} y="104" className="fill-background stroke-foreground/70 [paint-order:stroke] [stroke-width:2]">{letter}</text>
            <text x={x} y="104" className="fill-[url(#hatch-left)]">{letter}</text>
            <text x={x} y="104" fill="url(#name-light)" className={`transition-opacity duration-500 ${over ? "" : "opacity-0"}`}>{letter}</text>
          </g>
        );
      })}
    </svg>
  );
};

export default Wordmark;

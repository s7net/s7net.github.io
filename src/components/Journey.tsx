import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Box, Left, Right, Top } from "@/components/Iso";
import { at, poly, range, rows } from "@/lib/iso";

/* ---------- the route: a loop on the ground that starts and ends at the laptop ---------- */

type Point = [x: number, y: number, z: number];
const SEA_BED = -58;
const LEGS: Point[][] = [
  [[0, 600, 0], [0, 300, 0]],
  [[0, 300, 0], [0, 0, 0]],
  [[0, 0, 0], [250, 0, 0], [320, 0, SEA_BED], [500, 0, SEA_BED]],
  [[500, 0, SEA_BED], [680, 0, SEA_BED], [750, 0, 0], [1000, 0, 0]],
  [[1000, 0, 0], [1000, 600, 0]],
  [[1000, 600, 0], [0, 600, 0]],
];
const LAST = LEGS.length;
const screenLine = (points: Point[]) => points.map(([x, y, z]) => at(x, y, z).map((n) => n.toFixed(1)).join()).join(" ");
const ROUTE = screenLine(LEGS.flat());

// The heading lies over the top of the drawing.
const HEADING = 64;

const clamp = (n: number, low = 0, high = 1) => Math.max(low, Math.min(high, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** The way covered so far, ending where the packet is. `where` is 0 at the laptop and LAST back at it. */
const walk = (where: number) => {
  const leg = Math.min(LAST - 1, Math.floor(where));
  const done = LEGS.slice(0, leg).flat();
  const points = LEGS[leg];
  const lengths = points.slice(1).map((p, i) => Math.hypot(...p.map((n, k) => n - points[i][k])));
  let left = (where - leg) * lengths.reduce((a, b) => a + b);
  done.push(points[0]);
  for (let i = 0; i < lengths.length; i++) {
    const t = clamp(left / lengths[i]);
    done.push(points[i].map((n, k) => mix(n, points[i + 1][k], t)) as Point);
    if (t < 1) break;
    left -= lengths[i];
  }
  return done;
};

// Which of the stations the packet passes behind, on the first and the second half of each leg.
const BEHIND = [[true, false], [true, false], [false, false], [false, true], [false, true], [true, false]];
// How far from the middle of a station the packet is out of sight inside it. The sea hides nothing.
const INSIDE = [0.1, 0.11, 0.16, 0, 0.11, 0.09, 0.09];

/* ---------- stations ---------- */

const Station = ({ i, x, y, color, children }: { i: number; x: number; y: number; color: string; children: ReactNode }) => {
  const [sx, sy] = at(x, y);
  return <g data-station={i} className="station" transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} style={{ "--job": color } as CSSProperties}>{children}</g>;
};

const Laptop = () => (
  <Station i={0} x={0} y={600} color="#52a8ff">
    <Box x={-78} y={-50} w={156} d={108} h={6} />
    <Top x={-78} y={-50} z={6}>
      <path d={rows(5, 10, (o) => `M12 ${16 + o}H144`)} strokeWidth="6" strokeDasharray="7 3" className="stroke-foreground/20" />
      <rect x="54" y="72" width="48" height="28" rx="2" />
    </Top>
    <Box x={-78} y={-54} z={6} w={156} d={4} h={104} tone="bright" />
    <Left x={-78} y={-50} z={110}>
      <rect x="6" y="6" width="144" height="90" rx="3" fill="#0b0b0b" />
      <path d="M6 22H150" className="stroke-foreground/40" />
      {[13, 19, 25].map((x) => <circle key={x} cx={x} cy="14" r="1.8" />)}
      <rect x="34" y="9.5" width="108" height="9" rx="4.5" className="stroke-foreground/50" />
      <text x="40" y="16.8" className="fill-foreground stroke-none font-mono text-[7.5px]">s7net.ir</text>
      <g className="waiting"><circle cx="78" cy="58" r="9" strokeDasharray="38 20" className="anim fan" style={{ transformOrigin: "78px 58px" }} /></g>
      <g className="arrived">
        <path d="M78 30 96 39.5 78 49 60 39.5Z" fill="#4d4d4d" stroke="none" />
        <path d="M59 41.5 77 51V70L59 60.5Z" fill="#8f8f8f" stroke="none" />
        <path d="M97 41.5 79 51V70L97 60.5Z" fill="#ededed" stroke="none" />
        <text x="78" y="85" textAnchor="middle" className="fill-foreground stroke-none font-mono text-[9px] font-semibold">~/AmirHossein</text>
      </g>
    </Left>
  </Station>
);

const Modem = () => (
  <Station i={1} x={0} y={300} color="#ffb224">
    {[-38, 34].map((x) => <Box key={x} x={x} y={-24} z={22} w={4} d={4} h={58} />)}
    <Box x={-48} y={-30} w={96} d={60} h={24} tone="bright" />
    <Top x={-48} y={-30} z={24}><path d={rows(7, 6, (o) => `M24 ${12 + o}H72`)} className="stroke-foreground/40" /></Top>
    <Left x={-48} y={30} z={24}>
      {range(5).map((i) => <circle key={i} cx={12 + i * 11} cy="12" r="2.5" className="lamp" stroke="none" />)}
      <text x="70" y="15" className="fill-muted-foreground stroke-none font-mono text-[8px]">s7</text>
    </Left>
    <g transform={`translate(${at(0, -22, 74).join(" ")})`} className="wifi">
      {[14, 26, 38].map((r) => <path key={r} d={`M${-r * 0.8} ${-r * 0.6}A${r} ${r} 0 0 1 ${r * 0.8} ${-r * 0.6}`} />)}
      <circle r="2.5" fill="var(--job)" />
    </g>
  </Station>
);

const domains = [".com", ".net", ".org", ".dev", ".ir", ".io", ".app", ".xyz"];
const Directory = () => (
  <Station i={2} x={0} y={0} color="#bf7af0">
    <Box x={-52} y={-45} w={104} d={90} h={132} />
    <Top x={-52} y={-45} z={132}><text x="52" y="54" textAnchor="middle" className="fill-foreground stroke-none font-mono text-[26px] font-semibold">DNS</text></Top>
    <Left x={-52} y={45} z={132}>
      {domains.map((name, i) => (
        <g key={name} transform={`translate(${6 + (i % 2) * 47} ${7 + Math.floor(i / 2) * 31})`}>
          <rect width="45" height="27" rx="1.5" fill="#141414" className="stroke-foreground/60" />
          <text x="22.5" y="12" textAnchor="middle" className="fill-foreground/80 stroke-none font-mono text-[8.5px]">{name}</text>
          <path d="M16 19h13" />
        </g>
      ))}
    </Left>
    {/* the .ir drawer, pulled out */}
    <g className="drawer">
      <Box x={-46} y={45} z={36} w={45} d={34} h={27} tone="bright" />
      <Top x={-46} y={45} z={63}><path d={rows(6, 5, (o) => `M4 ${4 + o}H41`)} /></Top>
      <Left x={-46} y={79} z={63}>
        <text x="22.5" y="12" textAnchor="middle" className="fill-foreground stroke-none font-mono text-[8.5px] font-semibold">.ir</text>
        <path d="M16 19h13" />
      </Left>
    </g>
  </Station>
);

const SEA = { x: 215, y: -100, w: 570, d: 200, h: 92 };
const [right, front] = [SEA.x + SEA.w, SEA.y + SEA.d];
const SeaBack = () => (
  <g stroke="#52a8ff" strokeOpacity="0.45">
    <polygon points={poly([SEA.x, SEA.y, -SEA.h], [right, SEA.y, -SEA.h], [right, front, -SEA.h], [SEA.x, front, -SEA.h])} fill="#0b1118" />
    <path d={`M${at(SEA.x, SEA.y, -SEA.h).join(" ")}L${at(SEA.x, SEA.y).join(" ")}`} />
    <Top x={SEA.x} y={SEA.y} z={-SEA.h}>
      <path d="M40 40q30-14 60 0t60 0M300 30q30-14 60 0t60 0M90 165q30-14 60 0t60 0M380 170q30-14 60 0t60 0" className="stroke-foreground/25" />
      {[[70, 150], [260, 40], [450, 60], [330, 165], [520, 140]].map(([x, y]) => <path key={x} d={`M${x} ${y}l10-7 12 4 3 9-12 5-12-3z`} className="stroke-foreground/30" />)}
    </Top>
  </g>
);
const SeaFront = () => (
  <g stroke="#52a8ff" strokeOpacity="0.7">
    <g stroke="none" fill="#52a8ff" fillOpacity="0.07">
      <polygon points={poly([SEA.x, front, -SEA.h], [right, front, -SEA.h], [right, front, 0], [SEA.x, front, 0])} />
      <polygon points={poly([right, SEA.y, -SEA.h], [right, front, -SEA.h], [right, front, 0], [right, SEA.y, 0])} />
    </g>
    <path d={`M${at(SEA.x, front, -SEA.h).join(" ")}L${at(right, front, -SEA.h).join(" ")}L${at(right, SEA.y, -SEA.h).join(" ")}`} />
    {[[SEA.x, front], [right, front], [right, SEA.y]].map(([x, y]) => <path key={`${x}${y}`} d={`M${at(x, y, -SEA.h).join(" ")}L${at(x, y).join(" ")}`} />)}
    <polygon points={poly([SEA.x, SEA.y, 0], [right, SEA.y, 0], [right, front, 0], [SEA.x, front, 0])} fill="#52a8ff" fillOpacity="0.05" />
    <Top x={SEA.x} y={SEA.y}>
      <path d={rows(6, 32, (o) => `M${20 + (o % 64)} ${20 + o}` + "q10-7 20 0t20 0m40 0q10-7 20 0t20 0m70 0q10-7 20 0t20 0m50 0q10-7 20 0t20 0m30 0q10-7 20 0t20 0")} className="anim waves" strokeOpacity="0.45" />
    </Top>
    {/* a cargo ship on the surface */}
    <g className="anim ship stroke-foreground/70">
      <polygon points={poly([560, -70, 16], [660, -70, 16], [680, -52, 16], [660, -34, 16], [560, -34, 16])} fill="#1c1c1c" />
      <polygon points={poly([560, -34, 0], [652, -34, 0], [660, -34, 16], [560, -34, 16])} fill="#101010" />
      <polygon points={poly([652, -34, 0], [668, -52, 0], [680, -52, 16], [660, -34, 16])} fill="#161616" />
      <Box x={566} y={-66} z={16} w={18} d={28} h={26} tone="bright" />
      {[590, 612, 634].flatMap((x, i) => range(2 - (i % 2)).map((n) => <Box key={`${x}${n}`} x={x} y={-64} z={16 + n * 11} w={20} d={24} h={11} />))}
    </g>
  </g>
);

const Lock = () => (
  <Station i={4} x={1000} y={0} color="#62c073">
    <Box x={-52} y={-52} w={104} d={104} h={26} />
    <Top x={-52} y={-52} z={26}><rect x="10" y="10" width="84" height="84" className="stroke-foreground/30" /></Top>
    <g className="shackle">
      <Left x={-32} y={0} z={136}>
        <path d="M8 50V28a24 24 0 0 1 48 0V50H46V28a14 14 0 0 0-28 0V50Z" fill="#262626" className="stroke-foreground/85" />
      </Left>
    </g>
    <Box x={-40} y={-16} z={26} w={80} d={32} h={66} tone="bright" />
    <Left x={-40} y={16} z={92}>
      <circle cx="40" cy="28" r="8" className="lamp" /><path d="M36.5 34 34 50H46L43.5 34" className="lamp" />
      <text x="40" y="61" textAnchor="middle" className="fill-muted-foreground stroke-none font-mono text-[8px]">SSL</text>
    </Left>
  </Station>
);

const Server = () => (
  <Station i={5} x={1000} y={600} color="#ff8a4c">
    <Box x={-60} y={-50} w={120} d={100} h={8} />
    {range(7).map((n) => (
      <g key={n}>
        <Box x={-54} y={-44} z={10 + n * 22} w={108} d={88} h={19} tone={n === 6 ? "bright" : ""} />
        <Left x={-54} y={44} z={29 + n * 22}>
          <circle cx="9" cy="9.5" r="2.5" className="lamp" stroke="none" /><circle cx="18" cy="9.5" r="2.5" className="lamp" stroke="none" />
          <path d={rows(9, 4, (o) => `M${30 + o} 5v9`) + "M74 6h26v7H74z"} className="stroke-foreground/45" />
        </Left>
        <Right x={54} y={44} z={29 + n * 22}><path d="M10 6H78M10 9.5H78M10 13H78" className="stroke-foreground/25" /></Right>
      </g>
    ))}
    <Top x={-54} y={-44} z={161}><text x="54" y="49" textAnchor="middle" className="fill-foreground stroke-none font-mono text-[17px] font-semibold">s7net.ir</text></Top>
  </Station>
);

/* ---------- words ---------- */

type Timing = { name: string; from: number; time: number; color: string };
type Times = { total: number; parts: Timing[] };

const words = {
  en: {
    title: "What happens when you open s7net.ir",
    steps: [
      ["You type an address", "The browser has a name, s7net.ir, but it doesn't know where that is yet."],
      ["Out through the modem", "Over Wi-Fi or a cable, the request leaves your home."],
      ["DNS finds the address", "Computers find each other by number. DNS is the phone book that turns a name into one."],
      ["Under the sea", "When the server is in another country, the way there usually runs through glass fibre on the sea floor."],
      ["SSL locks it", "Browser and server agree on a secret key. From here on, nobody along the way can read what they say."],
      ["The server answers", "This site runs on Cloudflare. The page was built in advance, so the server only has to hand it over."],
      ["The page is here", "These are the real times from your own visit."],
    ],
    parts: ["DNS", "Connecting", "SSL", "Waiting", "Download"],
    you: "For you:",
    ms: (n: number) => (n < 1 ? "under 1 ms" : `${Math.round(n)} ms`),
    ready: "was already done",
    total: "In total",
  },
  fa: {
    title: "وقتی s7net.ir را باز می‌کنید چه می‌شود؟",
    steps: [
      ["آدرس را می‌نویسید", "مرورگر فقط یک اسم دارد: s7net.ir. هنوز نمی‌داند این سایت کجاست."],
      ["از مودم بیرون می‌رود", "درخواست با وای‌فای یا کابل به مودم می‌رسد و از خانه خارج می‌شود."],
      ["DNS آدرس را پیدا می‌کند", "کامپیوترها همدیگر را با عدد پیدا می‌کنند. DNS دفترچه تلفنی است که اسم را به عدد تبدیل می‌کند."],
      ["از زیر دریا می‌گذرد", "اگر سرور در کشور دیگری باشد، راهش معمولاً از فیبر نوری کف دریا رد می‌شود."],
      ["SSL قفلش می‌کند", "مرورگر و سرور روی یک کلید مخفی توافق می‌کنند. از اینجا به بعد کسی در راه نمی‌تواند حرفشان را بخواند."],
      ["سرور جواب می‌دهد", "این سایت روی Cloudflare است. صفحه از قبل ساخته شده و سرور فقط آن را تحویل می‌دهد."],
      ["صفحه رسید", "این‌ها زمان‌های واقعی همین بازدید شماست."],
    ],
    parts: ["DNS", "اتصال", "SSL", "انتظار برای سرور", "دانلود"],
    you: "برای شما:",
    ms: (n: number) => (n < 1 ? "کمتر از ۱ میلی‌ثانیه" : `${Math.round(n).toLocaleString("fa-IR")} میلی‌ثانیه`),
    ready: "از قبل انجام شده بود",
    total: "در مجموع",
  },
};
// The part of the measured times that belongs to each step.
const PART_OF_STEP = [undefined, undefined, 0, 1, 2, 3];
const LABELS = ["s7net.ir?", "s7net.ir?", "hello", "hello", "GET /", "200 OK", ""];

const measure = (names: string[]): Times | undefined => {
  const [page] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!page?.responseEnd) return;
  const secure = page.secureConnectionStart || page.connectEnd;
  const spans = [
    [page.domainLookupStart, page.domainLookupEnd, "#bf7af0"],
    [page.connectStart, secure, "#52a8ff"],
    [secure, page.connectEnd, "#62c073"],
    [page.requestStart, page.responseStart, "#ff8a4c"],
    [page.responseStart, page.responseEnd, "#ededed"],
  ] as const;
  return { total: page.responseEnd, parts: spans.map(([from, to, color], i) => ({ name: names[i], from, time: Math.max(0, to - from), color })) };
};

/** Follows one request from the visitor's laptop to the server and back, as the page scrolls. */
const Journey = ({ fa = false }: { fa?: boolean }) => {
  const t = words[fa ? "fa" : "en"];
  const box = useRef<HTMLElement>(null);
  const picture = useRef<SVGSVGElement>(null);
  const [step, setStep] = useState(0);
  const [times, setTimes] = useState<Times>();

  useEffect(() => setTimes(measure(t.parts)), [t]);

  useEffect(() => {
    const section = box.current!;
    const svg = picture.current!;
    const pick = <T extends Element>(name: string) => svg.querySelector<T>(name)!;
    const world = pick<SVGGElement>(".world");
    const trail = pick<SVGPolylineElement>(".trail");
    const packets = [...svg.querySelectorAll<SVGGElement>(".packet")];
    const stations = [...svg.querySelectorAll<SVGGElement>(".station")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let now = -1;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const { width, height } = svg.getBoundingClientRect();
      const rect = section.getBoundingClientRect();
      const pin = section.firstElementChild!.clientHeight;
      const goal = still ? LAST + 1 : clamp((56 - rect.top) / (rect.height - pin)) * (LAST + 0.7);
      now = now < 0 || Math.abs(goal - now) < 0.001 ? goal : now + (goal - now) * 0.14;

      // It rests at every station for a while. Under the sea it keeps moving.
      const at0 = Math.min(LAST, Math.floor(now));
      const pause = at0 === 3 ? 0 : 0.35;
      const where = Math.min(LAST, at0 + smooth(clamp((now - at0 - pause) / (1 - pause - (at0 === 2 ? 0 : 0.05)))));
      const way = walk(where);
      const [px, py] = at(...way[way.length - 1]);
      trail.setAttribute("points", screenLine(way));

      const leg = Math.min(LAST - 1, Math.floor(where));
      const part = where - leg;
      const behind = BEHIND[leg][part < 0.5 ? 0 : 1];
      const near = Math.min(INSIDE[leg] ? part / INSIDE[leg] : 1, INSIDE[leg + 1] ? (1 - part) / INSIDE[leg + 1] : 1);
      packets.forEach((packet, i) => {
        packet.style.opacity = (i === 0) === behind ? clamp(near * 3 - 2).toFixed(2) : "0";
        packet.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)})`);
        packet.querySelector("text")!.textContent = LABELS[leg];
      });
      svg.dataset.locked = String(where >= 4);

      const here = Math.round(where);
      for (const station of stations) {
        const i = Number(station.dataset.station);
        const close = Math.abs(where - i) < 0.12 || (i === 0 && where > LAST - 0.08);
        station.toggleAttribute("data-now", close);
        station.toggleAttribute("data-done", i === 0 ? where > LAST - 0.02 : where > i - 0.05);
      }
      setStep(here);

      // Follows the packet, then steps back to show the whole trip.
      const back = smooth(clamp((where - LAST + 0.55) / 0.55));
      const close = Math.min(width / 460, height / 400);
      const far = Math.min(width / 1680, (height - HEADING) / 1080);
      const zoom = mix(close, far, back);
      const [cx, cy] = [mix(px, 170, back), mix(py - 45, 350 - HEADING / 2 / far, back)];
      world.setAttribute("transform", `translate(${(width / 2).toFixed(1)} ${(height / 2).toFixed(1)}) scale(${zoom.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`);
      if (now !== goal) frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      const { top, bottom } = section.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) frame ||= requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
    };
  }, []);

  const packet = (
    <g className="packet" opacity="0">
      <circle cy="-14" r="24" className="halo" />
      <path d="M0-30 15-21.5 0-13-15-21.5Z" fill="#4d4d4d" />
      <path d="M-15-20 -1-12V5L-15-3Z" fill="#8f8f8f" />
      <path d="M15-20 1-12V5L15-3Z" fill="#ededed" />
      <text y="-40" textAnchor="middle" className="fill-foreground font-mono text-[13px]" />
    </g>
  );

  return (
    <section ref={box} id="journey" className="relative mx-[calc(50%-50vw)] h-[calc(100svh+620vh)] bg-background motion-reduce:h-auto">
      <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col overflow-hidden border-t motion-reduce:static motion-reduce:h-auto">
        <h2 className={`relative z-10 mx-auto w-full max-w-[800px] px-4 pt-4 text-2xl [text-shadow:0_0_12px_#0a0a0a,0_0_4px_#0a0a0a] font-semibold sm:px-5 sm:text-3xl ${fa ? "leading-normal" : "tracking-[-0.04em]"}`}>{t.title}</h2>
        <div aria-hidden dir="ltr" className="relative min-h-0 flex-1 motion-reduce:h-[50svh] motion-reduce:flex-none">
          <svg ref={picture} className="board absolute inset-x-0 -top-16 h-[calc(100%+4rem)] w-full fill-none stroke-foreground/60" strokeLinejoin="round">
            <g className="world">
              <SeaBack />
              <polyline points={ROUTE} className="stroke-foreground/25" strokeWidth="5" />
              <polyline points={ROUTE} stroke="#0a0a0a" strokeWidth="2.5" />
              <polyline className="trail" strokeWidth="2.5" />
              <g className="stroke-none">{packet}</g>
              <SeaFront />
              <Directory /><Modem /><Laptop /><Lock /><Server />
              <g className="stroke-none">{packet}</g>
            </g>
          </svg>
        </div>

        <div className="line-t relative z-10 mx-auto w-full max-w-[800px] bg-background">
          <ol className="grid">
            {t.steps.map(([name, text], i) => {
              const part = PART_OF_STEP[i] === undefined ? undefined : times?.parts[PART_OF_STEP[i]!];
              return (
                <li key={name} data-shown={i === step} className="gap-x-10 px-4 py-4 opacity-0 transition-opacity duration-300 [grid-area:1/1] data-[shown=true]:opacity-100 motion-reduce:opacity-100 motion-reduce:[grid-area:auto] sm:grid sm:min-h-[8.5rem] sm:content-start sm:px-5 sm:last:grid-cols-[1fr_1.7fr]">
                  <div>
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="mt-1 max-w-[60ch] leading-7 text-muted-foreground">{text}</p>
                  {part && (
                    <p className="mt-1 leading-7">
                      {t.you} <span style={{ color: part.color }}>{part.name}</span> {part.time ? t.ms(part.time) : t.ready}
                    </p>
                  )}
                  </div>
                  {i === LAST && times && (
                    <dl className="mt-3 space-y-1 text-sm sm:mt-0">
                      {times.parts.map(({ name, from, time, color }) => (
                        <div key={name} className="grid grid-cols-[7.5rem_1fr_7.5rem] items-center gap-3">
                          <dt className="text-muted-foreground">{name}</dt>
                          <dd aria-hidden className="relative h-1.5 bg-secondary">
                            {time > 0 && <span className="absolute inset-y-0 min-w-[2px]" style={{ insetInlineStart: `${(from / times.total) * 100}%`, width: `${(time / times.total) * 100}%`, background: color }} />}
                          </dd>
                          <dd className="text-end tabular-nums">{time ? t.ms(time) : "–"}</dd>
                        </div>
                      ))}
                      <div className="flex justify-between border-t pt-1.5 font-semibold"><dt>{t.total}</dt><dd className="tabular-nums">{t.ms(times.total)}</dd></div>
                    </dl>
                  )}
                </li>
              );
            })}
          </ol>
          <div aria-hidden className="flex gap-1 px-4 pb-4 motion-reduce:hidden sm:px-5">
            {t.steps.map(([name], i) => <span key={name} className={`h-0.5 flex-1 transition-colors duration-300 ${i <= step ? "bg-foreground" : "bg-border"}`} />)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;

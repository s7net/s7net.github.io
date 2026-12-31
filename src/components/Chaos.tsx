import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Box, Left, Top } from "@/components/Iso";
import { at, range, rows } from "@/lib/iso";

type State = "up" | "down" | "starting";
type Line = { id: number; time: string; text: string; color?: string };

const COUNT = 9;
const GAP = 94;
const SIZE = 50;
const SLAB = 13;
const REQUESTS = 14; // per tick, whatever number of servers is left to answer them
const LOAD = 0.95; // of one server, if it had to do all the work

const colors = { bad: "#ff6166", wait: "#ffb224", good: "#62c073", alert: "#52a8ff" };

// How far each slab of a server slides when it falls over.
const fallen = [[-4, 0, -2], [15, 13, 5], [-20, 20, -7], [10, 34, 9]].map(([x, y, turn]) => `translate(${x}px, ${y}px) rotate(${turn}deg)`);

const words = {
  en: {
    title: "Try to break it",
    text: "A small simulation of what I set up for a living. Click a server to knock it over and watch the others take its work.",
    all: "Knock them all over",
    answered: "Answered",
    failed: "Failed",
    running: "Running",
    knock: (name: string) => `Knock over ${name}`,
    ready: `${COUNT} servers are running`,
    down: (name: string) => `${name} went down`,
    moved: (left: number) => `traffic moved to the other ${left}`,
    movedLast: "one server is doing all the work",
    alert: "alert sent on Telegram",
    offline: "the site is offline",
    back: (name: string) => `${name} restarted by itself`,
    online: "the site is back",
    number: (n: number) => n.toLocaleString("en-US"),
  },
  fa: {
    title: "سعی کنید خرابش کنید",
    text: "شبیه‌سازی کوچکی از کاری که هر روز انجام می‌دهم. روی یک سرور بزنید تا از کار بیفتد و ببینید بقیه چطور کارش را به عهده می‌گیرند.",
    all: "همه را از کار بینداز",
    answered: "پاسخ داده‌شده",
    failed: "ناموفق",
    running: "سرور روشن",
    knock: (name: string) => `از کار انداختن ${name}`,
    ready: "هر ۹ سرور روشن‌اند",
    down: (name: string) => `${name} از کار افتاد`,
    moved: (left: number) => `ترافیک به ${left.toLocaleString("fa-IR")} سرور دیگر رفت`,
    movedLast: "همهٔ کار روی یک سرور است",
    alert: "هشدار در تلگرام فرستاده شد",
    offline: "سایت از دسترس خارج شد",
    back: (name: string) => `${name} خودش دوباره بالا آمد`,
    online: "سایت برگشت",
    number: (n: number) => n.toLocaleString("fa-IR"),
  },
};

const nameOf = (i: number) => `web-${i + 1}`;
const spot = (i: number) => ({ x: (i % 3) * GAP, y: Math.floor(i / 3) * GAP });
const wire = (i: number) => {
  const { x, y } = spot(i);
  return `M-62 ${GAP + SIZE / 2}H-26V${y + SIZE / 2}H${x}`;
};
// Drawn from the back to the front, so nearer servers cover the ones behind them.
const order = range(COUNT).sort((a, b) => spot(a).x + spot(a).y - spot(b).x - spot(b).y);

type ServerProps = { i: number; state: State; load: number; label: string; onHit: (i: number) => void };
const Server = ({ i, state, load, label, onHit }: ServerProps) => {
  const { x, y } = spot(i);
  const [cx, cy] = at(x + SIZE / 2, y + SIZE / 2, 20);
  const lamp = load > 0.8 ? colors.bad : load > 0.45 ? colors.wait : colors.good;
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    onHit(i);
  };
  return (
    <g role="button" tabIndex={0} aria-label={label} aria-disabled={state !== "up"} data-state={state} className="server" onClick={() => onHit(i)} onKeyDown={onKeyDown}>
      {range(4).map((n) => {
        const z = 2 + n * (SLAB + 3);
        const lit = state === "up" && n < Math.ceil(load * 4);
        return (
          <g key={n} className="slab" style={{ "--fallen": fallen[n], transformOrigin: `${cx}px ${cy}px` } as CSSProperties}>
            <Box x={x} y={y} z={z} w={SIZE} d={SIZE} h={SLAB} tone={n === 3 ? "bright" : ""} />
            <Left x={x} y={y + SIZE} z={z + SLAB}>
              <path d={rows(6, 3.4, (o) => `M${24 + o} 3.500v6`)} className="stroke-foreground/40" />
              <rect x="5" y="4.500" width="13" height="4" rx="1" stroke="none" className="transition-[fill] duration-500" fill={lit ? lamp : "hsl(var(--border))"} />
            </Left>
            {n === 3 && (
              <Top x={x} y={y} z={z + SLAB}>
                <text x={SIZE / 2} y={SIZE / 2 + 4} textAnchor="middle" className="fill-foreground stroke-none font-mono text-[12px]">{nameOf(i)}</text>
              </Top>
            )}
          </g>
        );
      })}
    </g>
  );
};

/** Nine pretend servers behind a load balancer. Visitors knock them over; the rest take the work until they come back. */
const Chaos = ({ fa = false }: { fa?: boolean }) => {
  const t = words[fa ? "fa" : "en"];
  const [servers, setServers] = useState<State[]>(() => range(COUNT).map(() => "up"));
  const [lines, setLines] = useState<Line[]>([{ id: 0, time: "--:--:--", text: t.ready, color: colors.good }]);
  const [count, setCount] = useState({ answered: 0, failed: 0 });
  // The timers below need the servers as they are when they go off, not when they were set.
  const now = useRef(servers);
  const timers = useRef(new Set<number>());
  const box = useRef<HTMLElement>(null);
  const nextId = useRef(1);

  const up = servers.filter((s) => s === "up").length;
  const load = up ? LOAD / up : 0;

  const later = (ms: number, run: () => void) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      run();
    }, ms);
    timers.current.add(id);
  };
  const log = (text: string, color?: string) => {
    const line = { id: nextId.current++, time: new Date().toLocaleTimeString("en-GB"), text, color };
    setLines((old) => [...old, line].slice(-7));
  };
  const change = (i: number, state: State) => {
    now.current = now.current.map((s, n) => (n === i ? state : s));
    setServers(now.current);
  };
  const alive = () => now.current.filter((s) => s === "up").length;

  const revive = (i: number, wait: number) => {
    later(wait, () => change(i, "starting"));
    later(wait + 1300, () => {
      const wasOffline = alive() === 0;
      change(i, "up");
      log(t.back(nameOf(i)), colors.good);
      if (wasOffline) log(t.online, colors.good);
    });
  };

  const hit = (i: number) => {
    if (now.current[i] !== "up") return;
    change(i, "down");
    log(t.down(nameOf(i)), colors.bad);
    const left = alive();
    if (left === 0) log(t.offline, colors.bad);
    else later(350, () => alive() && log(alive() === 1 ? t.movedLast : t.moved(alive())));
    later(800, () => log(t.alert, colors.alert));
    revive(i, 3000);
  };

  const hitAll = () => {
    const targets = range(COUNT).filter((i) => now.current[i] === "up");
    if (!targets.length) return;
    targets.forEach((i, n) => {
      later(n * 70, () => change(i, "down"));
      revive(i, 3000 + n * 350);
    });
    later(targets.length * 70, () => {
      log(t.offline, colors.bad);
      later(500, () => log(t.alert, colors.alert));
    });
  };

  useEffect(() => {
    const running = timers.current;
    const ticker = window.setInterval(() => {
      if (box.current!.closest("[data-inview]")?.getAttribute("data-inview") === "false") return;
      const key = now.current.includes("up") ? "answered" : "failed";
      setCount((old) => ({ ...old, [key]: old[key] + REQUESTS }));
    }, 250);
    return () => {
      clearInterval(ticker);
      running.forEach(clearTimeout);
      running.clear();
    };
  }, []);

  const stats = [
    { name: t.running, value: up, color: up === COUNT ? undefined : up ? colors.wait : colors.bad },
    { name: t.answered, value: count.answered },
    { name: t.failed, value: count.failed, color: count.failed ? colors.bad : undefined },
  ];

  return (
    <section id="chaos" ref={box}>
      <h2 className={`section-title ${fa ? "!tracking-normal" : ""}`}>{t.title}</h2>
      <p className={`max-w-[62ch] p-4 text-muted-foreground sm:p-5 ${fa ? "leading-7" : "leading-6"}`}>{t.text}</p>

      <div className="border-t sm:grid sm:grid-cols-[1.45fr_1fr]">
        <svg viewBox="-265 -72 500 366" className="board block w-full fill-none stroke-foreground/60" strokeLinejoin="round">
          <Top x={0} y={0}>
            <rect x="-40" y="-14" width={GAP * 2 + SIZE + 54} height={GAP * 2 + SIZE + 28} rx="6" className="stroke-border" />
            <path d={`M-400 ${GAP + SIZE / 2}H-110`} className="stroke-border" />
            <path d={`M-400 ${GAP + SIZE / 2}H-110`} pathLength={100} className="anim pulse" />
            {range(COUNT).map((i) => <path key={i} d={wire(i)} className="stroke-foreground/25" />)}
            {range(COUNT).map((i) => servers[i] === "up" && (
              <path key={i} d={wire(i)} pathLength={100} className="anim pulse" style={{ "--delay": `${-((i * 5) % 9) * 0.27}s` } as CSSProperties} />
            ))}
          </Top>
          <Box x={-110} y={GAP + 1} w={48} d={48} h={12} tone="bright" />
          <Top x={-110} y={GAP + 1} z={12}>
            <path d="M11 24H20M20 24 34 12M20 24H36M20 24 34 36M29 11.500l5.500 .2-1 5.300M32 20l4.500 4-4.500 4M33.500 31l1 5.300-5.500 .2" stroke={up ? colors.good : colors.bad} />
          </Top>
          {order.map((i) => <Server key={i} i={i} state={servers[i]} load={load} label={t.knock(nameOf(i))} onHit={hit} />)}
        </svg>

        <div className="flex flex-col border-t sm:border-s sm:border-t-0">
          <dl className="grid grid-cols-3 divide-x border-b rtl:divide-x-reverse">
            {stats.map(({ name, value, color }) => (
              <div key={name} className="flex flex-col-reverse px-3 py-3">
                <dt className="text-xs text-muted-foreground">{name}</dt>
                <dd className="text-xl font-semibold tabular-nums transition-colors" style={{ color }}>{t.number(value)}</dd>
              </div>
            ))}
          </dl>
          <ol className={`h-[13.25rem] shrink-0 grow space-y-2 overflow-hidden p-3 text-[13px] leading-5 ${fa ? "" : "font-mono text-xs"}`}>
            {lines.map(({ id, time, text, color }) => (
              <li key={id} className="fade-in flex gap-3">
                <time className="shrink-0 font-mono text-xs leading-5 text-muted-foreground">{time}</time>
                <span style={{ color }}>{text}</span>
              </li>
            ))}
          </ol>
          <div className="p-3">
            <button type="button" onClick={hitAll} disabled={!up} className="btn btn-quiet w-full disabled:opacity-50">{t.all}</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chaos;

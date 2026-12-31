import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { rows } from "@/lib/iso";

type Line = { text: string; href?: string; runs?: string[]; typed?: boolean };

const telegram = { text: "t.me/s7net", href: "https://t.me/s7net" };
const github = { text: "github.com/s7net", href: "https://github.com/s7net" };
const projects: Line[] = [
  { text: "ControlH", href: "https://github.com/s7net/ControlH" },
  { text: "MonitorFlare", href: "https://github.com/s7net/MonitorFlare" },
  { text: "LinuxCMD", href: "https://github.com/s7net/LinuxCMD" },
  { text: "Ghabooli", href: "https://github.com/s7net/Ghabooli" },
];

const words = {
  en: {
    title: "The old machine",
    text: "It still works. Click the screen and type a command, or press its keys.",
    input: "Command for the old computer",
    power: "Power",
    ready: "Type help and press Enter.",
    help: ["whoami", "projects", "skills", "contact", "date", "clear", "reboot"],
    whoami: ["AmirHossein Soleimani, also s7net.", "DevOps engineer. I run Linux servers", "and build tools for them."],
    skills: ["Linux, Docker, Kubernetes, Terraform,", "Ansible, Nginx, Cloudflare, Bash"],
    contact: "Write to me on Telegram:",
    sudo: "You are not in the sudoers file.",
    remove: "Nice try. There is a backup.",
    exit: "There is no way out. Try reboot.",
    unknown: (name: string) => `${name}: command not found`,
    locale: "en-GB",
  },
  fa: {
    title: "کامپیوتر قدیمی",
    text: "هنوز کار می‌کند. روی صفحه‌اش بزنید و دستور بنویسید، یا دکمه‌های خودش را فشار دهید.",
    input: "دستور برای کامپیوتر قدیمی",
    power: "روشن و خاموش",
    ready: "بنویسید help و Enter بزنید.",
    help: ["whoami", "projects", "skills", "contact", "date", "clear", "reboot"],
    whoami: ["امیرحسین سلیمانی، معروف به s7net.", "مهندس DevOps؛ سرور لینوکسی مدیریت می‌کنم", "و برایش ابزار می‌سازم."],
    skills: ["Linux, Docker, Kubernetes, Terraform,", "Ansible, Nginx, Cloudflare, Bash"],
    contact: "در تلگرام به من پیام بدهید:",
    sudo: "شما اجازهٔ sudo ندارید.",
    remove: "تلاش خوبی بود. بکاپ داریم.",
    exit: "راه خروجی نیست. reboot را امتحان کنید.",
    unknown: (name: string) => `دستور ${name} پیدا نشد`,
    locale: "fa-IR",
  },
};

const PROMPT = "C:\\s7net>";

/* ---------- keyboard: rows get wider towards the viewer ---------- */

type Key = { id: string; label: string; size: number };
const letters = (text: string): Key[] => [...text].map((id) => ({ id, label: id.toUpperCase(), size: 1 }));
const keyRows: Key[][] = [
  [...letters("1234567890-"), { id: "Backspace", label: "←", size: 2 }],
  [{ id: "Tab", label: "", size: 1.5 }, ...letters("qwertyuiop"), { id: "/", label: "/", size: 1.5 }],
  [{ id: "CapsLock", label: "", size: 1.8 }, ...letters("asdfghjkl"), { id: "Enter", label: "Enter", size: 2.2 }],
  [{ id: "Shift", label: "", size: 2.3 }, ...letters("zxcvbnm."), { id: "ShiftRight", label: "", size: 2.7 }],
  [{ id: "Control", label: "", size: 1.6 }, { id: "Alt", label: "", size: 1.4 }, { id: " ", label: "", size: 7 }, { id: "AltGraph", label: "", size: 1.4 }, { id: "Meta", label: "", size: 1.6 }],
];
const UNITS = 13;
const [TOP, BOTTOM] = [522, 622];
const edge = (y: number) => {
  const t = (y - TOP) / (BOTTOM - TOP);
  return { left: 182 - t * 34, right: 566 + t * 34 };
};
const keys = keyRows.flatMap((row, r) => {
  const y1 = TOP + 10 + r * 16.6;
  const y2 = y1 + 13.6;
  let used = 0;
  return row.map((key) => {
    const [from, to] = [used / UNITS, (used + key.size) / UNITS];
    used += key.size;
    const x = (part: number, y: number) => edge(y).left + 12 + part * (edge(y).right - edge(y).left - 24);
    const points = [[x(from, y1) + 1.5, y1], [x(to, y1) - 1.5, y1], [x(to, y2) - 1.5, y2], [x(from, y2) + 1.5, y2]];
    return { ...key, points: points.map((p) => p.map((n) => n.toFixed(1)).join()).join(" "), x: (x(from, y2) + x(to, y2)) / 2, y: y2 - 4 };
  });
});

const Case = () => (
  <g className="stroke-foreground/70">
    {/* the tube behind the monitor's front */}
    <path d="M214 34 250 6H550L586 34Z" fill="#141414" />
    <path d={rows(9, 26, (o) => `M${296 + o} 12v14`)} className="stroke-foreground/35" />
    <rect x="176" y="34" width="448" height="332" rx="16" fill="#191919" />
    <rect x="198" y="54" width="404" height="272" rx="20" fill="#0f0f0f" />
    <path d="M198 74 176 50M602 74l22-24M198 306l-22 40M602 306l22 40" className="stroke-foreground/20" />
    <text x="212" y="350" className="fill-muted-foreground stroke-none font-mono text-[13px]">s7net</text>
    <path d={rows(8, 5, (o) => `M${470 + o} 340v12`)} className="stroke-foreground/40" />
    {/* stand */}
    <path d="M318 366H482L500 390H300Z" fill="#111" />
    {/* the case it stands on */}
    <path d="M136 402 166 390H634L664 402Z" fill="#141414" />
    <rect x="136" y="402" width="528" height="92" rx="5" fill="#191919" />
    <path d={rows(11, 7, (o) => `M158 ${414 + o}h92`)} className="stroke-foreground/35" />
    <rect x="276" y="414" width="150" height="30" rx="2" fill="#101010" />
    <path d="M288 429h126M392 422v14h10v-14" />
    <rect x="276" y="452" width="150" height="30" rx="2" fill="#101010" />
    <path d="M296 467h84M396 463h14v8h-14z" />
    <path d="M446 412v72" className="stroke-foreground/25" />
    <text x="464" y="432" className="fill-foreground stroke-none font-mono text-[15px] font-semibold">S7-486</text>
    <text x="464" y="448" className="fill-muted-foreground stroke-none font-mono text-[10px]">640K RAM</text>
    {/* mouse */}
    <path d="M664 470c44 6 60 26 44 52-8 12-18 14-22 30" />
    <path d="M664 566c0-12 9-18 21-18s22 6 23 18l3 32c0 12-10 18-24 18s-25-6-25-18Z" fill="#191919" />
    <path d="M663 578h46M686 548v30" />
  </g>
);

/** A working old computer: a screen that answers commands and a keyboard that follows what is typed. */
const OldComputer = ({ fa = false }: { fa?: boolean }) => {
  const t = words[fa ? "fa" : "en"];
  const boot: Line[] = [{ text: "S7NET BIOS v4.86" }, { text: "Memory test: 640K OK" }, { text: "Loading ~/AmirHossein ... done" }, { text: "" }, { text: t.ready }];

  const [on, setOn] = useState(true);
  const [booted, setBooted] = useState(boot.length);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [pressed, setPressed] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const past = useRef<{ list: string[]; at: number }>({ list: [], at: 0 });

  const ready = on && booted >= boot.length;

  useEffect(() => {
    if (!on || booted >= boot.length) return;
    const id = window.setTimeout(() => setBooted((n) => n + 1), booted === 0 ? 500 : 280);
    return () => clearTimeout(id);
  }, [on, booted, boot.length]);

  useEffect(() => {
    page.current!.scrollTop = page.current!.scrollHeight;
  }, [lines, booted]);

  const restart = () => {
    setLines([]);
    setValue("");
    setBooted(0);
  };
  const toggle = () => {
    if (!on) restart();
    setOn(!on);
  };

  const answer = (command: string): Line[] => {
    const [name, ...rest] = command.split(/\s+/);
    const plain = (list: string[]) => list.map((text) => ({ text }));
    switch (name.toLowerCase()) {
      case "help":
      case "ls":
      case "dir":
        return [{ text: "", runs: t.help }];
      case "whoami":
      case "about":
        return plain(t.whoami);
      case "projects":
        return projects;
      case "skills":
        return plain(t.skills);
      case "contact":
        return [{ text: t.contact }, telegram, github];
      case "date":
        return [{ text: new Date().toLocaleString(t.locale) }];
      case "echo":
        return [{ text: rest.join(" ") }];
      case "sudo":
        return [{ text: t.sudo }];
      case "rm":
      case "format":
        return [{ text: t.remove }];
      case "exit":
        return [{ text: t.exit }];
      default:
        return [{ text: t.unknown(name) }];
    }
  };

  const run = (command: string) => {
    if (!ready) return;
    const text = command.trim();
    setValue("");
    if (text) past.current = { list: [...past.current.list, text], at: past.current.list.length + 1 };
    if (/^(clear|cls)$/i.test(text)) return setLines([]);
    if (/^reboot$/i.test(text)) return restart();
    setLines((old) => [...old, { text: `${PROMPT} ${text}`, typed: true }, ...(text ? answer(text) : [])].slice(-60));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    setPressed(e.key.length === 1 ? e.key.toLowerCase() : e.key);
    const step = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
    if (!step) return;
    e.preventDefault();
    const { list, at } = past.current;
    past.current.at = Math.max(0, Math.min(list.length, at + step));
    setValue(list[past.current.at] ?? "");
  };

  const press = (id: string) => {
    if (!ready) return;
    setPressed(id);
    window.setTimeout(() => setPressed(null), 140);
    if (id === "Enter") run(value);
    else if (id === "Backspace") setValue((old) => old.slice(0, -1));
    else if (id.length === 1) setValue((old) => (old + id).slice(0, 40));
  };

  return (
    <section id="old-computer">
      <h2 className={`section-title ${fa ? "!tracking-normal" : ""}`}>{t.title}</h2>
      <p className={`max-w-[62ch] p-4 text-muted-foreground sm:p-5 ${fa ? "leading-7" : "leading-6"}`}>{t.text}</p>

      <div dir="ltr" className="overflow-hidden border-t py-6 sm:py-10">
        <div className="relative left-1/2 w-[122%] -translate-x-1/2 sm:w-full">
          <svg viewBox="0 0 800 640" className="board block w-full select-none fill-none" strokeLinejoin="round" strokeLinecap="round">
            <Case />
            <circle cx="450" cy="346" r="3.5" fill={on ? "#62c073" : "#333"} />
            <circle cx="626" cy="428" r="3" fill={on ? "#62c073" : "#333"} />
            <circle cx="612" cy="428" r="3" fill={booted < boot.length && on ? "#ffb224" : "#333"} />
            <g role="button" tabIndex={0} aria-label={t.power} aria-pressed={on} onClick={toggle} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())} className="group cursor-pointer outline-none">
              <rect x="556" y="448" width="86" height="32" rx="4" fill="#242424" className="stroke-foreground/70 group-hover:stroke-foreground group-focus-visible:stroke-ring" />
              <path d="M599 456v7M594 459a7 7 0 1 0 10 0" stroke={on ? "#62c073" : "currentColor"} strokeWidth="1.5" />
            </g>

            <polygon points={`182,${TOP} 566,${TOP} 600,${BOTTOM} 148,${BOTTOM}`} fill="#161616" className="stroke-foreground/70" />
            <path d={`M148 ${BOTTOM}v9H600v-9`} fill="#0f0f0f" className="stroke-foreground/70" />
            <g aria-hidden>
              {keys.map(({ id, label, points, x, y }) => (
                <g key={id} onPointerDown={(e) => { e.preventDefault(); press(id); }} className="cursor-pointer">
                  <polygon points={points} className={`transition-colors duration-150 ${pressed === id ? "fill-[#62c073] stroke-[#62c073]" : "fill-[#262626] stroke-foreground/45 hover:fill-[#3a3a3a]"}`} />
                  <text x={x} y={y} textAnchor="middle" className="pointer-events-none fill-foreground/80 stroke-none font-mono text-[8px]">{label}</text>
                </g>
              ))}
            </g>
          </svg>

          <div data-on={on} onClick={() => !window.getSelection()?.toString() && input.current!.focus({ preventScroll: true })} className="tube absolute left-[26.5%] top-[10.2%] h-[39%] w-[47%] cursor-text overflow-hidden text-[10px] leading-[1.55] sm:text-[13px]">
            <div className="tube-picture h-full">
              <div ref={page} className="h-full overflow-y-auto px-[6%] py-[5%] [scrollbar-width:none]">
                {boot.slice(0, booted).map(({ text }, i) => <p key={i} dir="auto" className="min-h-[1.55em]">{text}</p>)}
                <div role="log">
                  {lines.map(({ text, href, runs, typed }, i) => (
                    <p key={i} dir={typed ? "ltr" : "auto"} className="min-h-[1.55em] break-words">
                      {href ? <a href={href} className="underline underline-offset-2">{text}</a>
                        : runs ? runs.map((name) => <button key={name} type="button" onClick={() => run(name)} className="mr-[1.2em] underline decoration-dotted underline-offset-2">{name}</button>)
                        : text}
                    </p>
                  ))}
                </div>
                <form onSubmit={(e: FormEvent) => { e.preventDefault(); run(value); }} className={`relative ${ready ? "" : "invisible"}`}>
                  <span aria-hidden className="whitespace-pre-wrap break-all">
                    {PROMPT} {value}
                    <span className={`anim ml-px inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] ${focused ? "bg-current [animation:caret_1.1s_steps(1)_infinite]" : "border border-current"}`} />
                  </span>
                  {/* 16px text, or phones zoom in on the field */}
                  <input
                    ref={input}
                    value={value}
                    maxLength={40}
                    aria-label={t.input}
                    autoComplete="off"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="go"
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={onKeyDown}
                    onKeyUp={() => setPressed(null)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => { setFocused(false); setPressed(null); }}
                    className="absolute inset-0 h-full w-full cursor-text bg-transparent text-base text-transparent opacity-0 outline-none"
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OldComputer;

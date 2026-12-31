import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";
import { Box, Left, Right, Top } from "@/components/Iso";
import { at, poly, rows, TALL, TILT, TURN } from "@/lib/iso";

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
    whoami: ["AmirHossein Soleimani, also s7net.", "DevOps engineer. I run Linux servers and build tools for them."],
    skills: ["Linux, Docker, Kubernetes, Terraform, Ansible, Nginx, Cloudflare, Bash"],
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
    whoami: ["امیرحسین سلیمانی، معروف به s7net.", "مهندس DevOps؛ سرور لینوکسی مدیریت می‌کنم و برایش ابزار می‌سازم."],
    skills: ["Linux, Docker, Kubernetes, Terraform, Ansible, Nginx, Cloudflare, Bash"],
    contact: "در تلگرام به من پیام بدهید:",
    sudo: "شما اجازهٔ sudo ندارید.",
    remove: "تلاش خوبی بود. بکاپ داریم.",
    exit: "راه خروجی نیست. reboot را امتحان کنید.",
    unknown: (name: string) => `دستور ${name} پیدا نشد`,
    locale: "fa-IR",
  },
};

const PROMPT = "C:\\s7net>";

/* ---------- the machine, seen from the same corner as the cube in the logo ---------- */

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
const KEYBOARD = { x: 6, y: 256, w: 207, d: 68, h: 7 };
const keys = keyRows.flatMap((row, r) => {
  let used = 0;
  return row.map((key) => {
    const x = KEYBOARD.x + 6 + used * 15;
    used += key.size;
    return { ...key, x, y: KEYBOARD.y + 5 + r * 11.8, w: key.size * 15 - 1.6 };
  });
});

// The monitor is a cube. Its screen is real text, laid over the front of it.
const CUBE = 230;
const FLOOR = 14;
const SCREEN = { x: 17, z: FLOOR + CUBE - 17, w: 196, h: 160 };
const VIEW = { x: -290, y: -264, w: 498, h: 568 };
const percent = (n: number) => `${(n * 100).toFixed(3)}%`;
const [screenX, screenY] = at(SCREEN.x, CUBE, SCREEN.z);
/** One millimetre of the drawing, in page units. */
const mm = (n: number) => `calc(100cqw * ${n} / ${VIEW.w})`;
const screenStyle: CSSProperties = {
  left: percent((screenX - VIEW.x) / VIEW.w),
  top: percent((screenY - VIEW.y) / VIEW.h),
  width: mm(SCREEN.w),
  height: mm(SCREEN.h),
  transform: `matrix(${TURN}, ${TILT}, 0, ${TALL}, 0, 0)`,
  transformOrigin: "0 0",
};

const Tower = () => (
  <>
    <Box x={-96} y={10} z={0} w={80} d={220} h={212} />
    <Top x={-96} y={10} z={212}><path d={rows(12, 6, (o) => `M14 ${120 + o}h52`)} className="stroke-foreground/35" /></Top>
    <Left x={-96} y={230} z={212}>
      <path d="M4 4H76V208H4Z" className="stroke-foreground/25" />
      <g className="fill-background">
        <path d="M9 10H71V30H9ZM9 34H71V54H9ZM9 60H71V74H9Z" />
      </g>
      <path d="M13 22H67M55 26h8M13 46H67M40 41v10h7V41M15 67H58M61 65h6v5h-6z" />
      <text x="10" y="94" className="fill-foreground stroke-none font-mono text-[13px] font-semibold">S7-486</text>
      <text x="10" y="104" className="fill-muted-foreground stroke-none font-mono text-[7.5px]">640K RAM</text>
      <path d={rows(10, 5, (o) => `M10 ${156 + o}h60`)} className="stroke-foreground/35" />
    </Left>
  </>
);

const Monitor = () => (
  <>
    <Box x={45} y={45} z={0} w={140} d={150} h={FLOOR} />
    {/* The faces are lit like the logo: dark top, brightest on the right. */}
    <g className="stroke-foreground/85">
      <polygon points={poly([0, 0, FLOOR + CUBE], [CUBE, 0, FLOOR + CUBE], [CUBE, CUBE, FLOOR + CUBE], [0, CUBE, FLOOR + CUBE])} fill="#131313" />
      <polygon points={poly([0, CUBE, FLOOR], [CUBE, CUBE, FLOOR], [CUBE, CUBE, FLOOR + CUBE], [0, CUBE, FLOOR + CUBE])} fill="#1f1f1f" />
      <polygon points={poly([CUBE, 0, FLOOR], [CUBE, CUBE, FLOOR], [CUBE, CUBE, FLOOR + CUBE], [CUBE, 0, FLOOR + CUBE])} fill="#343434" />
    </g>
    <Top x={0} y={0} z={FLOOR + CUBE}>
      <path d={rows(16, 7, (o) => `M50 ${32 + o}H180`)} className="stroke-foreground/35" />
      <path d="M0 200H230" className="stroke-foreground/40" />
    </Top>
    <Left x={0} y={CUBE} z={FLOOR + CUBE}>
      <rect x="9" y="9" width="212" height="176" rx="12" fill="#0f0f0f" />
      <path d="M9 21 0 0M221 21l9-21M12 181 0 196M218 181l12 15" className="stroke-foreground/20" />
      <text x="14" y="211" className="fill-foreground stroke-none font-mono text-[12px] font-semibold">s7net</text>
      <path d={rows(8, 4, (o) => `M${78 + o} 201v14`)} className="stroke-foreground/45" />
      <circle cx="132" cy="208" r="6" /><path d="M132 208v-6" />
      <circle cx="152" cy="208" r="6" /><path d="M152 208l4-4" />
    </Left>
    <Right x={CUBE} y={CUBE} z={FLOOR + CUBE}>
      <path d="M30 0V230" className="stroke-foreground/50" />
      <path d={rows(18, 7, (o) => `M60 ${40 + o}H200`)} className="stroke-foreground/35" />
    </Right>
  </>
);

const Mouse = () => (
  <>
    <Top x={0} y={0}><path d="M236 262C236 246 250 246 250 232V120" className="stroke-foreground/50" /></Top>
    <Box x={226} y={262} w={22} d={36} h={9} tone="bright" />
    <Top x={226} y={262} z={9}><path d="M0 14H22M11 0V14" /></Top>
  </>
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
        <div className="relative mx-auto max-w-[650px] [container-type:inline-size] max-sm:-mx-[3%]">
          <svg viewBox={Object.values(VIEW).join(" ")} className="board block w-full select-none fill-none stroke-foreground/70" strokeLinejoin="round" strokeLinecap="round">
            <Tower />
            <Monitor />
            <Left x={-96} y={230} z={212}>
              <circle cx="52" cy="118" r="2.5" fill={on ? "#62c073" : "#333"} />
              <circle cx="64" cy="118" r="2.5" fill={on && booted < boot.length ? "#ffb224" : "#333"} />
            </Left>
            <Left x={0} y={CUBE} z={FLOOR + CUBE}>
              <g role="button" tabIndex={0} aria-label={t.power} aria-pressed={on} onClick={toggle} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())} className="group cursor-pointer outline-none">
                <rect x="176" y="196" width="42" height="24" rx="3" fill="#2a2a2a" className="group-hover:stroke-foreground group-focus-visible:stroke-ring" />
                <path d="M197 201v6M193 203.5a6 6 0 1 0 8 0" stroke={on ? "#62c073" : "currentColor"} />
              </g>
            </Left>
            <Top x={0} y={0}><path d="M40 256V244H-6V200" className="stroke-foreground/50" /></Top>
            <Box {...KEYBOARD} />
            <g aria-hidden>
              {keys.map(({ id, label, x, y, w }) => (
                <g key={id} onPointerDown={(e) => { e.preventDefault(); press(id); }} className={`key cursor-pointer ${pressed === id ? "pressed" : ""}`}>
                  <Box x={x} y={y} z={KEYBOARD.h} w={w} d={10} h={4} />
                  <Top x={x} y={y} z={KEYBOARD.h + 4}><text x={w / 2} y="7.5" textAnchor="middle" className="pointer-events-none fill-foreground stroke-none font-mono text-[7px]">{label}</text></Top>
                </g>
              ))}
            </g>
            <Mouse />
          </svg>

          <div data-on={on} style={screenStyle} onClick={() => !window.getSelection()?.toString() && input.current!.focus({ preventScroll: true })} className="tube absolute cursor-text overflow-hidden text-[length:calc(100cqw*11.5/498)] leading-[1.5] sm:text-[length:calc(100cqw*8/498)]">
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

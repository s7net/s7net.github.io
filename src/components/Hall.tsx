import { useEffect, useRef, type CSSProperties } from "react";
import { drawHall, type Rack } from "@/lib/hall";

// Left and right in turn, from the entrance to the door.
const racks: Rack[] = [
  ["Debian", "#ff5c8a"],
  ["Ubuntu", "#ff8a4c"],
  ["Nginx", "#62c073"],
  ["Bash", "#62c073"],
  ["Docker", "#52a8ff"],
  ["Kubernetes", "#6f9bff"],
  ["Terraform", "#a78bfa"],
  ["Ansible", "#ff6166"],
  ["GitLab CI", "#ff8a4c"],
  ["GitHub Actions", "#52a8ff"],
  ["Hetzner", "#ff6166"],
  ["Cloudflare", "#ffb224"],
  ["PostgreSQL", "#6f9bff"],
  ["MySQL", "#3bb3c9"],
  ["Redis", "#ff6166"],
  ["MongoDB", "#62c073"],
  ["Prometheus", "#ff8a4c"],
  ["Grafana", "#ffb224"],
  ["Firewalls", "#ff6166"],
  ["Tunnels", "#62c073"],
];

const words = {
  en: { title: "Walk through the server room", text: "The tools I work with, rack by rack. My projects are behind the door.", door: "Work" },
  fa: { title: "از سالن سرورها رد شوید", text: "ابزارهایی که با آن‌ها کار می‌کنم، رک به رک. پروژه‌هایم پشت در هستند.", door: "پروژه‌ها" },
};

// The next section rises over this much of the last screen, once the visitor is through the door.
const OVERLAP = 0.9;
// The walk ends a little later, so there is never an empty screen in between.
const WALK_END = 0.55;

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** A server room that the visitor walks through by scrolling, up to the door that leads to the projects. */
const Hall = ({ fa = false }: { fa?: boolean }) => {
  const box = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const { title, text, door } = words[fa ? "fa" : "en"];

  useEffect(() => {
    const section = box.current!;
    const screen = canvas.current!;
    const context = screen.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(section).fontFamily;
    const look = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let walked = -1;
    let frame = 0;
    let visible = false;

    const draw = (time: number) => {
      const { clientWidth: width, clientHeight: height } = screen;
      const density = Math.min(2, window.devicePixelRatio);
      if (screen.width !== Math.round(width * density) || screen.height !== Math.round(height * density)) {
        screen.width = Math.round(width * density);
        screen.height = Math.round(height * density);
      }
      context.setTransform(density, 0, 0, density, 0, 0);
      const rect = section.getBoundingClientRect();
      const goal = still ? 0.12 : clamp((56 - rect.top) / (rect.height - height - height * WALK_END));
      walked = walked < 0 ? goal : walked + (goal - walked) * 0.12;
      look.x += (mouse.x - look.x) * 0.06;
      look.y += (mouse.y - look.y) * 0.06;
      caption.current!.style.opacity = still ? "1" : String(1 - clamp((walked - 0.1) / 0.12));
      drawHall(context, racks, { width, height, walked, seconds: still ? 0 : time / 1000, look, door, font });
      frame = visible && !still ? requestAnimationFrame(draw) : 0;
    };

    // Only draws while it is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) frame ||= requestAnimationFrame(draw);
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        walked = -1;
      }
    });
    observer.observe(section);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onResize = () => {
      if (visible) frame ||= requestAnimationFrame(draw);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
    };
  }, [door]);

  return (
    <section ref={box} id="hall" style={{ "--overlap": -OVERLAP } as CSSProperties} className="relative left-1/2 mb-[calc((100svh-3.5rem)*var(--overlap))] h-[calc(100svh+440vh)] w-screen -translate-x-1/2 bg-background motion-reduce:mb-0 motion-reduce:h-[70svh]">
      <div className="sticky top-14 h-[calc(100svh-3.5rem)] overflow-hidden border-t motion-reduce:h-full">
        <canvas ref={canvas} aria-hidden className="block h-full w-full" />
        <div ref={caption} className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/80 to-transparent pt-24">
          <div className="mx-auto max-w-[800px] px-4 pb-8 sm:px-5">
            <h2 className={`text-3xl font-semibold sm:text-4xl ${fa ? "leading-normal" : "tracking-[-0.04em]"}`}>{title}</h2>
            <p className="mt-2 max-w-[52ch] leading-7 text-muted-foreground">{text}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hall;

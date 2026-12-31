import { useEffect, useRef, useState, type ReactNode } from "react";
import Motherboard from "@/components/Motherboard";

const LIFT = 200; // how high above the board a part fades out
// Shares of the scroll in which nothing moves: the finished computer first, the bare board last.
const HOLD_START = 0.05;
const HOLD_END = 0.15;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

type Step = { name: string; text: string };
/** steps[0] is the bare board, then the parts in the order they were put in. They come off in reverse. */
type Props = { intro: Step; steps: Step[]; children: ReactNode };

/** The first screen. It stays in place while scrolling takes a computer apart, with the name (children) below it. */
const BuildStage = ({ intro, steps, children }: Props) => {
  const box = useRef<HTMLDivElement>(null);
  const last = steps.length - 1;
  // The part coming off now, 0 for the bare board, or last + 1 while the computer is still whole.
  const [step, setStep] = useState(last + 1);
  const { name, text } = steps[step] ?? intro;

  useEffect(() => {
    const stage = box.current!;
    const parts = [...stage.querySelectorAll<SVGGElement>(".part")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let now = -1;
    let frame = 0;

    const tick = () => {
      frame = 0;
      const rect = stage.getBoundingClientRect();
      const pin = stage.firstElementChild!.clientHeight;
      const scrolled = (56 - rect.top) / (rect.height - pin);
      const goal = (1 - clamp((scrolled - HOLD_START) / (1 - HOLD_START - HOLD_END))) * last;
      now = now < 0 || Math.abs(goal - now) < 0.002 ? goal : now + (goal - now) * 0.16;
      for (const part of parts) {
        const t = clamp((now - (Number(part.dataset.step) - 1) - Number(part.dataset.late) * 0.1) / 0.6);
        part.style.setProperty("--lift", (LIFT * (1 - t) ** 2).toFixed(2));
        part.style.setProperty("--shown", clamp(t * 5).toFixed(2));
        part.toggleAttribute("data-lifted", t < 1);
      }
      stage.dataset.power = now > last - 0.25 ? "on" : "off";
      setStep(now > last - 0.04 ? last + 1 : Math.ceil(now - 0.04));
      if (now !== goal) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
    };
  }, [last]);

  return (
    <div ref={box} data-power="on" className="stage">
      <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col">
        <div aria-hidden className="relative min-h-0 flex-1">
          <div dir="ltr" className="absolute inset-0">
            <Motherboard className="absolute left-1/2 top-0 h-[84%] w-[145%] -translate-x-1/2 overflow-visible sm:h-full sm:w-full" />
          </div>
          <div key={step} className="fade-in absolute bottom-0 start-0 min-h-[6.75rem] max-w-[17rem] p-4 sm:left-auto sm:right-0 sm:min-h-0 sm:max-w-sm sm:p-5 sm:text-right">
            <p className="font-semibold">{name}</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
          </div>
        </div>
        <ol aria-hidden className="line-t hidden grid-cols-6 divide-x text-center text-sm rtl:divide-x-reverse sm:grid">
          {steps.slice(1).map(({ name }, i) => (
            <li key={name} className={`relative py-2 transition-colors duration-300 ${i < step ? "text-foreground" : "text-muted-foreground"}`}>
              {name}
              <span className={`absolute inset-x-0 -top-px h-px origin-left bg-foreground transition-transform duration-500 rtl:origin-right ${i < step ? "" : "scale-x-0"}`} />
            </li>
          ))}
        </ol>
        {children}
      </div>
    </div>
  );
};

export default BuildStage;

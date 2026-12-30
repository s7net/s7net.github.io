import { useEffect, type RefObject } from "react";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/**
 * Opens and closes the `.fold` children of `parent` like a folding phone, with scrolling as the hinge.
 * Sets --fold on each: 1 is folded, 0 is flat. It follows the scroll with some inertia, so wheel steps never show.
 */
export const useFold = (parent: RefObject<HTMLElement>) => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = [...parent.current!.querySelectorAll<HTMLElement>(":scope > .fold")];
    // Positive while it opens from the bottom of the window, negative while it closes at the top.
    const folds = sections.map(() => 0);
    const gone = sections.map(() => true);
    let before = 0;
    let frame = 0;

    const tick = (now: number) => {
      const step = 1 - Math.exp(-Math.min((now - before) / 1000, 0.05) * 9);
      before = now;
      const height = window.innerHeight;
      const goals = sections.map((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        const opening = 1 - clamp((height - top) / (height * 0.3));
        const closing = 1 - clamp((bottom - 56) / (height * 0.32));
        return { fold: opening || -closing, gone: top >= height || bottom <= 56 };
      });
      let moving = false;
      sections.forEach((section, i) => {
        const goal = goals[i];
        // Out of sight it lies flat, because links to it would otherwise stop at its tilted position.
        if (goal.gone) folds[i] = goal.fold = 0;
        else if (gone[i]) folds[i] = goal.fold;
        gone[i] = goal.gone;
        const gap = goal.fold - folds[i];
        if (Math.abs(gap) > 0.002) moving = true;
        folds[i] = Math.abs(gap) > 0.002 ? folds[i] + gap * step : goal.fold;
        section.style.setProperty("--fold", Math.abs(folds[i]).toFixed(4));
        section.dataset.fold = folds[i] > 0 ? "opening" : folds[i] < 0 ? "closing" : "flat";
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      before = performance.now();
      frame = requestAnimationFrame(tick);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
    };
  }, [parent]);
};

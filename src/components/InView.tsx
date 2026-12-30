import { useEffect, useRef, useState, type ReactNode } from "react";

// Runs the .anim elements inside it only while they are on screen.
const InView = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "-15% 0px",
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} data-inview={inView}>{children}</div>;
};

export default InView;

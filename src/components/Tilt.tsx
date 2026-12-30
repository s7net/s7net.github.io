import type { PointerEvent, ReactNode } from "react";

// Leans its content towards the cursor. Touch and reduced motion leave it flat (see .tilt).
const Tilt = ({ children }: { children: ReactNode }) => {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--tx", String((e.clientX - box.left) / box.width - 0.5));
    e.currentTarget.style.setProperty("--ty", String((e.clientY - box.top) / box.height - 0.5));
  };

  return (
    <div className="tilt" onPointerMove={onMove}>
      <div className="tilt-card">{children}</div>
    </div>
  );
};

export default Tilt;

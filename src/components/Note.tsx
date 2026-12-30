// Handwritten margin note; only shown when there is room beside the frame.
const Note = ({ children, side, className = "" }: { children: string; side: "left" | "right"; className?: string }) => (
  <p
    aria-hidden
    className={`pointer-events-none absolute hidden w-36 font-hand text-xl leading-5 text-muted-foreground xl:block ${
      side === "left" ? "right-full mr-5 text-right" : "left-full ml-5"
    } ${className}`}
  >
    {children}
    <svg
      viewBox="0 0 40 26"
      className={`mt-1 h-6 w-9 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6] ${side === "left" ? "ml-auto" : "-scale-x-100"}`}
    >
      <path d="M4 3C6 15 18 21 35 19M28 13l8 6-9 5" />
    </svg>
  </p>
);

export default Note;

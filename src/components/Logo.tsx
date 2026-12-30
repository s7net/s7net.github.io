// public/favicon.svg carries the same drawing.
const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 36 36.5" aria-hidden className={className}>
    <path d="M17 0 33.3 8.5 19.5 17 2.8 9.5Z" fill="#4d4d4d" />
    <path d="M2 11 18.9 18.6V36.5L2 29Z" fill="#8f8f8f" />
    <path d="M20.9 18.4 34 9.4V27L20.9 36.5Z" fill="#ededed" />
  </svg>
);

export default Logo;

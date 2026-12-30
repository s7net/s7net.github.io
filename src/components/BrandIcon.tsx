import { siGithub, siTelegram } from "simple-icons";

const brands = {
  telegram: { path: siTelegram.path, color: "#26a5e4" },
  // GitHub's own logo is white on dark pages.
  github: { path: siGithub.path, color: "#ffffff" },
};

const BrandIcon = ({ name, size = 16, color = brands[name].color }: { name: keyof typeof brands; size?: number; color?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden className="shrink-0">
    <path d={brands[name].path} />
  </svg>
);

export default BrandIcon;

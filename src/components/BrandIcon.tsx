import { siGithub, siTelegram } from "simple-icons";

const brands = { telegram: siTelegram, github: siGithub };

const BrandIcon = ({ name, size = 16 }: { name: keyof typeof brands; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className="shrink-0">
    <path d={brands[name].path} />
  </svg>
);

export default BrandIcon;

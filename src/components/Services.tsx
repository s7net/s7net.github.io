import type { CSSProperties, ReactNode } from "react";

const green = "#62c073";
const blue = "#52a8ff";
const amber = "#ffb224";
const red = "#ff6166";

const at = (seconds: number, extra = {}) => ({ "--at": `${seconds}s`, ...extra }) as CSSProperties;

const racks = [0, 1, 2].map((i) => (
  <g key={i} className="anim show" style={at(i * 0.5)}>
    <rect x="55" y={70 - i * 26} width="110" height="20" rx="3" className="fill-secondary stroke-foreground/60" />
    <path d={`M100 ${80 - i * 26}h54`} className="stroke-foreground/30" strokeDasharray="3 3" />
    <circle cx="67" cy={80 - i * 26} r="3" className="fill-foreground/20" />
    <circle cx="67" cy={80 - i * 26} r="3" fill={green} className="anim show" style={at(2 + i * 0.35)} />
    <circle cx="78" cy={80 - i * 26} r="3" className="fill-foreground/20" />
    <circle cx="78" cy={80 - i * 26} r="3" fill={green} className="anim show" style={at(2.2 + i * 0.35)} />
  </g>
));

const pipeline = (
  <>
    <path d="M44 54H176" className="stroke-border" />
    <path d="M44 54H176" pathLength={100} stroke={blue} className="anim draw" style={at(0.6)} />
    {["build", "test", "ship"].map((step, i) => (
      <g key={step}>
        <circle cx={44 + i * 66} cy="54" r="13" className="fill-background stroke-foreground/40" />
        <g className="anim show" style={at(0.4 + i * 0.55)}>
          <circle cx={44 + i * 66} cy="54" r="13" fill="#0d2a45" stroke={blue} />
          <path d={`M${38.5 + i * 66} 54.5l4 4 7-8`} stroke={blue} strokeWidth="1.8" />
        </g>
        <text x={44 + i * 66} y="86" textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">{step}</text>
      </g>
    ))}
  </>
);

const code = (
  <>
    <rect x="22" y="18" width="78" height="76" rx="4" className="fill-secondary stroke-foreground/40" />
    {[38, 54, 30, 46].map((width, i) => (
      <path key={i} d={`M32 ${33 + i * 15}h${width}`} pathLength={100} strokeWidth="4" stroke={amber} className="anim draw" style={at(i * 0.55)} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <g key={i} className="anim show" style={at(0.6 + i * 0.55)}>
        <rect x={126 + (i % 2) * 38} y={22 + Math.floor(i / 2) * 38} width="30" height="30" rx="4" className="fill-background" stroke={amber} />
        <path d={`M${134 + (i % 2) * 38} ${37 + Math.floor(i / 2) * 38}h14`} stroke={amber} />
      </g>
    ))}
  </>
);

const uptime = (
  <>
    {Array.from({ length: 18 }, (_, i) => (
      <rect key={i} x={20 + i * 10.2} y="58" width="6" height="34" rx="1.5" fill={i === 13 ? red : green} className="anim show" style={at(i * 0.13)} />
    ))}
    <g className="anim show" style={at(2.1)}>
      <path d="M155.6 54V44" stroke={red} />
      <rect x="92" y="16" width="112" height="28" rx="5" className="fill-secondary" stroke={red} />
      <circle cx="106" cy="30" r="3.5" fill={red} />
      <text x="116" y="34" className="fill-foreground font-mono text-[11px]">web1 is down</text>
    </g>
  </>
);

const backup = (
  <>
    <g className="fill-secondary stroke-foreground/60">
      <path d="M28 34v44c0 5 9 9 21 9s21-4 21-9V34" />
      <ellipse cx="49" cy="34" rx="21" ry="9" />
      <path d="M28 49c0 5 9 9 21 9s21-4 21-9M28 64c0 5 9 9 21 9s21-4 21-9" className="fill-none" />
    </g>
    <path d="M76 58H146" className="stroke-border" strokeDasharray="3 4" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x="74" y="52" width="12" height="12" rx="2" fill={green} className="anim move" style={at(i * 0.7, { "--x": "66px" })} />
        <rect x="150" y={73 - i * 17} width="44" height="14" rx="2" className="stroke-foreground/30" strokeDasharray="3 3" />
        <g className="anim show" style={at(1 + i * 0.7)}>
          <rect x="150" y={73 - i * 17} width="44" height="14" rx="2" fill="#11291a" stroke={green} />
          <path d={`M157 ${80 - i * 17}h18`} stroke={green} />
          <circle cx="186" cy={80 - i * 17} r="2" fill={green} />
        </g>
      </g>
    ))}
  </>
);

const network = (
  <>
    <path d="M20 36H108M20 76H108M112 56H176" className="stroke-border" />
    <circle cx="20" cy="36" r="6" className="fill-background stroke-foreground/60" />
    <circle cx="20" cy="76" r="6" className="fill-background stroke-foreground/60" />
    <rect x="176" y="40" width="26" height="32" rx="3" className="fill-secondary stroke-foreground/60" />
    <path d="M182 50h14M182 57h14M182 64h8" className="stroke-foreground/40" />
    {[0, 2.3].map((start) => (
      <g key={start}>
        <circle cx="26" cy="36" r="4" fill={green} className="anim move" style={at(start, { "--x": "80px" })} />
        <circle cx="112" cy="56" r="4" fill={green} className="anim move" style={at(start + 1.1, { "--x": "66px" })} />
        <circle cx="26" cy="76" r="4" fill={red} className="anim move" style={at(start + 1.2, { "--x": "76px" })} />
      </g>
    ))}
    <path d="M110 20V92" className="stroke-foreground/70" strokeWidth="5" strokeDasharray="13 2" />
    <path d="M96 70l12 12M108 70l-12 12" stroke={red} strokeWidth="2" className="anim show" style={at(2.3)} />
  </>
);

const services: { art: ReactNode; title: string; text: string }[] = [
  { art: racks, title: "Server setup", text: "Install, configure and lock down Linux servers, on a cloud or on dedicated machines." },
  { art: pipeline, title: "Automated deploys", text: "Build, test and release pipelines with GitHub Actions or GitLab CI." },
  { art: code, title: "Infrastructure as code", text: "Repeatable environments with Docker, Kubernetes, Terraform and Ansible." },
  { art: uptime, title: "Monitoring and alerts", text: "Metrics, logs and status pages, with a message when something breaks." },
  { art: backup, title: "Backups you can restore", text: "Encrypted, scheduled backups of databases and files, stored off the server." },
  { art: network, title: "Networking and Cloudflare", text: "Firewalls, tunnels, DNS, SSL and moving domains between accounts." },
];

const Services = () => (
  <section id="services">
    <h2 className="section-title">What I can help with</h2>
    <ul className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ art, title, text }) => (
        <li key={title} className="bg-background">
          <svg viewBox="0 0 220 108" aria-hidden className="h-36 w-full border-b fill-none sm:h-32">
            {art}
          </svg>
          <div className="p-4 sm:p-5">
            <h3 className="font-semibold tracking-[-0.02em]">{title}</h3>
            <p className="mt-2 leading-6 text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default Services;

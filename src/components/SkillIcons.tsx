import {
  siAlmalinux,
  siAlpinelinux,
  siAnsible,
  siCentos,
  siCloudflare,
  siCplusplus,
  siDatadog,
  siDebian,
  siDigitalocean,
  siDocker,
  siElasticstack,
  siGithubactions,
  siGitlab,
  siGnubash,
  siGo,
  siGrafana,
  siHetzner,
  siInfomaniak,
  siKubernetes,
  siMongodb,
  siMysql,
  siNetdata,
  siNewrelic,
  siNginx,
  siPhp,
  siPostgresql,
  siPrometheus,
  siPython,
  siRclone,
  siRedis,
  siSqlite,
  siTerraform,
  siTypescript,
  siUbuntu,
  type SimpleIcon,
} from "simple-icons";
import { BrickWall, Cable, Cloud, Database, Globe, Route, Server, Waypoints, type LucideIcon } from "lucide-react";

// Brand logos come from simple-icons; Lucide covers general topics and brands it doesn't carry.
type Skill = [name: string, icon: SimpleIcon | LucideIcon, color?: string];

const groups: { title: string; skills: Skill[] }[] = [
  {
    title: "Systems",
    skills: [
      ["Debian", siDebian],
      ["Ubuntu", siUbuntu],
      ["AlmaLinux", siAlmalinux],
      ["CentOS", siCentos],
      ["Alpine", siAlpinelinux],
    ],
  },
  {
    title: "Hosting",
    skills: [
      ["Hetzner", siHetzner],
      ["Azure", Cloud, "#3b9eff"],
      ["DigitalOcean", siDigitalocean],
      ["Infomaniak", siInfomaniak],
      ["Cloudflare", siCloudflare],
      ["Asiatech", Server, "#ffb224"],
    ],
  },
  {
    title: "Infrastructure",
    skills: [
      ["Docker", siDocker],
      ["Kubernetes", siKubernetes],
      ["Terraform", siTerraform],
      ["Ansible", siAnsible],
      ["Nginx", siNginx],
    ],
  },
  {
    title: "Delivery",
    skills: [
      ["GitHub Actions", siGithubactions],
      ["GitLab CI", siGitlab],
    ],
  },
  {
    title: "Monitoring",
    skills: [
      ["Prometheus", siPrometheus],
      ["Grafana", siGrafana],
      ["Netdata", siNetdata],
      ["ELK Stack", siElasticstack],
      ["Datadog", siDatadog],
      ["New Relic", siNewrelic],
    ],
  },
  {
    title: "Networking",
    skills: [
      ["Routing", Route, "#ffb224"],
      ["Firewalls", BrickWall, "#ff6166"],
      ["Tunnels", Cable, "#62c073"],
      ["Xray Core", Waypoints, "#a78bfa"],
      ["CDN", Globe, "#52a8ff"],
    ],
  },
  {
    title: "Data",
    skills: [
      ["MySQL", siMysql],
      ["PostgreSQL", siPostgresql],
      ["MongoDB", siMongodb],
      ["Redis", siRedis],
      ["SQLite", siSqlite],
      ["S3", Database, "#62c073"],
      ["Rclone", siRclone],
    ],
  },
  {
    title: "Languages",
    skills: [
      ["Bash", siGnubash],
      ["Python", siPython],
      ["PHP", siPhp],
      ["Go", siGo],
      ["TypeScript", siTypescript],
      ["C++", siCplusplus],
    ],
  },
];

const SkillIcon = ({ icon: Icon, color }: { icon: Skill[1]; color?: string }) =>
  "path" in Icon ? (
    // Lifts near-black brand colours so they stay visible on the dark page.
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-5 w-5 shrink-0"
      fill={`#${Icon.hex}`}
      style={{ fill: `oklch(from #${Icon.hex} max(l, 0.65) c h)` }}
    >
      <path d={Icon.path} />
    </svg>
  ) : (
    <Icon size={20} strokeWidth={1.75} color={color} aria-hidden className="shrink-0" />
  );

const SkillIcons = () => (
  <section id="stack">
    <h2 className="section-title">Stack</h2>
    <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
    {groups.map(({ title, skills }) => (
      <div key={title} className="bg-background px-4 py-5 sm:px-5">
        <h3 className="text-sm text-muted-foreground">{title}</h3>
        <ul className="mt-4 space-y-3.5">
          {skills.map(([name, icon, color]) => (
            <li key={name} className="flex items-center gap-3 text-[0.9375rem] font-medium leading-5">
              <SkillIcon icon={icon} color={color} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    ))}
    </div>
  </section>
);

export default SkillIcons;

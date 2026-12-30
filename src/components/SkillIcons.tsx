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
type Skill = [name: string, icon: SimpleIcon | LucideIcon];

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
      ["Azure", Cloud],
      ["DigitalOcean", siDigitalocean],
      ["Infomaniak", siInfomaniak],
      ["Cloudflare", siCloudflare],
      ["Asiatech", Server],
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
      ["Routing", Route],
      ["Firewalls", BrickWall],
      ["Tunnels", Cable],
      ["Xray Core", Waypoints],
      ["CDN", Globe],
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
      ["S3", Database],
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

const SkillIcon = ({ icon: Icon }: { icon: Skill[1] }) =>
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
    <Icon size={20} strokeWidth={1.75} aria-hidden className="shrink-0 text-muted-foreground" />
  );

const SkillIcons = () => (
  <section id="stack">
    <h2 className="section-title">Stack</h2>
    <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
    {groups.map(({ title, skills }) => (
      <div key={title} className="bg-background px-4 py-5 sm:px-5">
        <h3 className="text-sm text-muted-foreground">{title}</h3>
        <ul className="mt-4 space-y-3.5">
          {skills.map(([name, icon]) => (
            <li key={name} className="flex items-center gap-3 text-[0.9375rem] font-medium leading-5">
              <SkillIcon icon={icon} />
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

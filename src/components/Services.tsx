import { Activity, ArchiveRestore, CloudCog, GitBranch, Network, ServerCog } from "lucide-react";

const services = [
  { icon: ServerCog, title: "Server setup", text: "Install, configure and lock down Linux servers, on a cloud or on dedicated machines." },
  { icon: GitBranch, title: "Automated deploys", text: "Build, test and release pipelines with GitHub Actions or GitLab CI." },
  { icon: CloudCog, title: "Infrastructure as code", text: "Repeatable environments with Docker, Kubernetes, Terraform and Ansible." },
  { icon: Activity, title: "Monitoring and alerts", text: "Metrics, logs and status pages, with a message when something breaks." },
  { icon: ArchiveRestore, title: "Backups you can restore", text: "Encrypted, scheduled backups of databases and files, stored off the server." },
  { icon: Network, title: "Networking and Cloudflare", text: "Firewalls, tunnels, DNS, SSL and moving domains between accounts." },
];

const Services = () => (
  <section id="services">
    <h2 className="section-title">What I can help with</h2>
    <ul className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ icon: Icon, title, text }) => (
        <li key={title} className="bg-background p-4 sm:p-5">
          <Icon size={22} strokeWidth={1.75} aria-hidden />
          <h3 className="mt-4 font-semibold tracking-[-0.02em]">{title}</h3>
          <p className="mt-2 leading-6 text-muted-foreground">{text}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Services;

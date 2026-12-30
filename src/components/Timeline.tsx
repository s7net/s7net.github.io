const years = [
  {
    year: "2026",
    items: [
      ["Dec", "ControlH", "ControlH", "Web panel for Hetzner Cloud servers"],
      ["Dec", "LinuxCMD", "LinuxCMD", "Linux command reference in Persian"],
      ["Dec", "Ghabooli", "Ghabooli", "Driving theory game for web and Android"],
      ["Dec", "MonitorFlare node", "monitorflare-node", "Server metrics agent, written in Rust"],
      ["Oct", "certy", "certy", "SSL certificates without root access"],
      ["Aug", "Cloudflare Zone Cloner", "cloudflare-zone-cloner", "Moves zone settings between accounts"],
      ["Jul", "MonitorFlare", "MonitorFlare", "Started my fork of the monitoring service"],
      ["Jun", "archiver", "archiver", "The backup scripts, rebuilt as one tool"],
      ["Feb", "gsh", "GlyNet-Shell", "SSH manager for a jump host"],
    ],
  },
  {
    year: "2025",
    items: [["Jun", "bk2tg", "bk2tg", "Sends file and folder backups to Telegram"]],
  },
  {
    year: "2024",
    items: [["Jun", "C++ String Toolkit", "CPP-String-Tools", "String functions for people learning C++"]],
  },
  {
    year: "2023",
    items: [
      ["Nov", "EDU-CPP", "EDU-CPP", "C++ lessons with examples, in Persian"],
      ["Nov", "MySQL Backup", "MySQL_Backup", "My first backup script on GitHub, in PHP"],
    ],
  },
];

const Timeline = () => (
  <section id="timeline">
    <h2 className="section-title">Timeline</h2>
      <p className="p-4 text-muted-foreground sm:p-5">
        What I started and when, by the date each repository was created.
      </p>
    {years.map(({ year, items }) => (
      <div key={year} className="border-t sm:grid sm:grid-cols-[6rem_1fr]">
        <h3 className="px-4 pt-4 font-semibold sm:px-5 sm:py-3">{year}</h3>
        <ol className="divide-y sm:border-l">
          {items.map(([month, name, repo, text]) => (
            <li key={repo}>
              <a
                href={`https://github.com/s7net/${repo}`}
                className="grid grid-cols-[3rem_1fr] gap-x-3 px-4 py-3 transition-colors hover:bg-secondary focus-visible:ring-inset focus-visible:ring-offset-0 sm:grid-cols-[2.5rem_12.5rem_1fr] sm:px-5"
              >
                <span className="text-muted-foreground">{month}</span>
                <span className="font-medium">{name}</span>
                <span className="col-start-2 text-muted-foreground sm:col-start-3">{text}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    ))}
  </section>
);

export default Timeline;

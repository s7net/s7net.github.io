import Tilt from "@/components/Tilt";
import controlh from "@/assets/controlh.webp";
import monitorflare from "@/assets/monitorflare.webp";
import linuxcmd from "@/assets/linuxcmd.webp";
import ghabooli from "@/assets/ghabooli.webp";

const projects = [
  {
    id: "controlh",
    name: "ControlH",
    image: controlh,
    alt: "ControlH listing the servers of a Hetzner project, with sample data",
    text: "A web panel for Hetzner Cloud: every project, server, IP and storage bucket in one place, with limited access for each admin. Telegram and Bale bots warn you when a server turns off or an invoice is due. It installs with one command and needs no database. My fork of ErfJabs/Hector.",
    href: "https://github.com/s7net/ControlH#install",
    action: "Install ControlH",
  },
  {
    id: "monitorflare",
    name: "MonitorFlare",
    image: monitorflare,
    alt: "MonitorFlare status page in Persian showing 24 hours of uptime",
    text: "Checks sites, ports, DNS and SSL expiry, alerts you on Telegram, Discord or Slack, and publishes a status page. It runs on your own Cloudflare account, so there is no server to maintain. My fork of ByteHolic/MonitorFlare, with a Rust agent I wrote for server metrics.",
    href: "https://monitorflare-installer.pages.dev",
    action: "Install MonitorFlare",
  },
  {
    id: "linuxcmd",
    name: "LinuxCMD",
    image: linuxcmd,
    alt: "LinuxCMD home page in Persian with a penguin and an in-browser terminal",
    text: "A Persian reference for Linux: more than 1,690 commands taken apart flag by flag, with practice missions and a simulated terminal in the browser.",
    href: "https://linux-cmd-one.vercel.app",
    action: "Open LinuxCMD",
  },
  {
    id: "ghabooli",
    name: "Ghabooli",
    image: ghabooli,
    alt: "Three phone screens from the Ghabooli driving theory game",
    text: "Teaches the Iranian driving theory test as a game, with 283 road signs, right-of-way scenes and full mock exams. It works offline and needs no account.",
    href: "https://ghabooli.pages.dev",
    action: "Play Ghabooli",
  },
];

const Projects = () => (
  <section id="work">
    <h2 className="section-title">Work</h2>
    <div className="grid gap-px bg-border md:grid-cols-2">
      {projects.map((p, i) => (
        <article
          key={p.id}
          id={p.id}
          className={`bg-background p-4 sm:p-5 ${i < 2 ? "md:col-span-2 md:grid md:grid-cols-[1.4fr_1fr] md:items-center md:gap-6" : ""}`}
        >
          <Tilt>
          <img
            src={p.image}
            alt={p.alt}
            loading="lazy"
            className={`w-full rounded-lg border object-cover object-top ${i < 2 ? "aspect-[4/3]" : "aspect-[2/1]"}`}
          />
          </Tilt>
          <div className={i < 2 ? "mt-6 md:mt-0" : "mt-6"}>
            <h3 className="title-sm">{p.name}</h3>
            <p className="mt-3 max-w-[56ch] leading-6 text-muted-foreground">{p.text}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={p.href} className="btn btn-quiet">{p.action}</a>
              <a href={`https://github.com/s7net/${p.name}`} className="text-link">{p.name} on GitHub</a>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;

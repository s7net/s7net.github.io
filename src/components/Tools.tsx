import { useState, type CSSProperties } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { Check, Copy } from "lucide-react";

const raw = "https://raw.githubusercontent.com/s7net";

const tools = [
  {
    name: "gsh",
    job: "SSH for many servers",
    summary:
      "Manages SSH to all your servers from one jump host. I wrote it after limiting SSH on every server to a few trusted addresses.",
    usage: [
      ["gsh", "pick a server from a list"],
      ["gsh web1", "connect"],
      ["gsh web1 uptime", "run one command"],
      ["gsh root@1.1.1.1", "connect to a server you haven't saved"],
    ],
    install: `curl -fsSL ${raw}/GlyNet-Shell/refs/heads/main/install-gsh.sh | bash`,
    repo: "GlyNet-Shell",
  },
  {
    name: "archiver",
    job: "Backup and restore",
    summary:
      "Backs up MySQL, PostgreSQL, SQLite and files on Linux, cPanel and DirectAdmin servers. Plain Bash, with encryption, retention rules and uploads to Telegram or Discord.",
    usage: [
      ["archiver add", "set up a backup"],
      ["archiver run --dry-run", "check it without writing anything"],
      ["archiver run", "back up now"],
      ["archiver restore", "restore step by step"],
    ],
    install: `curl -fsSL ${raw}/archiver/refs/heads/main/install.sh | bash`,
    repo: "archiver",
  },
  {
    name: "certy",
    job: "Free SSL certificates",
    summary:
      "Gets a Let's Encrypt certificate with one command and renews it. Works without root, even in the jailed shell of a shared cPanel account.",
    usage: [
      ["certy", "answer a few questions"],
      ["certy -d example.com --wildcard", "or do it in one line"],
      ["certy cloudflare", "save a Cloudflare API token"],
    ],
    install: `curl -fsSL ${raw}/certy/main/install.sh | bash`,
    repo: "certy",
  },
  {
    name: "zone cloner",
    job: "Cloudflare migrations",
    summary:
      "Copies a Cloudflare zone's rules and settings to another domain, even in a different account. It backs up the target first and never touches DNS records.",
    usage: [["python3 cloudflare_clone.py", "review the plan, then apply it"]],
    install: "git clone https://github.com/s7net/cloudflare-zone-cloner.git",
    repo: "cloudflare-zone-cloner",
  },
];

const Command = ({ text }: { text: string }) => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <button type="button" onClick={copy} className="btn btn-main">
      {status === "copied" ? <Check size={16} color="#62c073" aria-hidden /> : <Copy size={16} aria-hidden />}
      <span aria-live="polite">
        {status === "copied" ? "Copied" : status === "failed" ? "Can't copy" : "Copy install command"}
      </span>
    </button>
  );
};

const Tools = () => (
  <section id="tools">
    <h2 className="section-title">Command-line tools</h2>
      <p className="p-4 text-muted-foreground sm:p-5">
        Small programs for jobs I kept repeating on servers. All of them are on GitHub.
      </p>
    <Tabs.Root
      defaultValue={tools[0].name}
      orientation="vertical"
      className="grid grid-cols-[minmax(0,1fr)] gap-px border-t bg-border lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    >
      <Tabs.List aria-label="Command-line tools" className="grid grid-cols-2 gap-px lg:grid-cols-1">
        {tools.map((tool) => (
          <Tabs.Trigger
            key={tool.name}
            value={tool.name}
            className="bg-background px-4 py-4 text-left transition-colors hover:bg-secondary focus-visible:ring-inset focus-visible:ring-offset-0 data-[state=active]:bg-accent sm:px-5"
          >
            <span className="block font-mono font-medium">{tool.name}</span>
            <span className="mt-0.5 block text-sm text-muted-foreground">{tool.job}</span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {tools.map((tool) => (
        <Tabs.Content
          key={tool.name}
          value={tool.name}
          className="flex flex-col bg-background p-4 focus-visible:ring-inset focus-visible:ring-offset-0 data-[state=inactive]:hidden sm:p-5 lg:min-h-[25rem]"
        >
          <p className="max-w-[60ch] leading-7">{tool.summary}</p>
          <dl className="mb-8 mt-6 divide-y rounded-lg border">
            {tool.usage.map(([command, does], i) => (
              <div key={command} className="px-4 py-3 sm:grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-center sm:gap-5">
                <dt className="break-words font-mono text-sm">
                  <span
                    className="anim typed inline-block"
                    style={{ "--steps": command.length, "--time": `${command.length * 28}ms`, animationDelay: `${i * 450}ms` } as CSSProperties}
                  >
                    {command}
                  </span>
                </dt>
                <dd className="anim fade-in text-sm text-muted-foreground" style={{ animationDelay: `${i * 450 + command.length * 28}ms` }}>{does}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
            <Command text={tool.install} />
            <a href={`https://github.com/s7net/${tool.repo}`} className="text-link">
              {tool.name} on GitHub
            </a>
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  </section>
);

export default Tools;

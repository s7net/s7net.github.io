import { Languages } from "lucide-react";
import Logo from "@/components/Logo";

const links = [
  { href: "#about", label: "About", wideOnly: true },
  { href: "#work", label: "Work" },
  { href: "#tools", label: "Tools", wideOnly: true },
  { href: "#timeline", label: "Timeline", wideOnly: true },
  { href: "#contact", label: "Contact" },
];

const Nav = () => (
  <nav aria-label="Main" className="sticky top-0 z-20 border-b bg-background">
    <div className="relative mx-auto flex h-14 max-w-[800px] items-center justify-between px-4 sm:px-5">
      <a href="/" className="flex items-center gap-2 rounded py-2 font-mono text-sm font-medium sm:text-base">
        ~/AmirHossein
        <Logo className="h-5 w-5" />
      </a>
      <ul className="flex items-center text-sm">
        {links.map(({ href, label, wideOnly }) => (
          <li key={href} className={wideOnly ? "hidden sm:block" : undefined}>
            <a href={href} className="block rounded px-1.5 py-2.5 text-muted-foreground transition-colors hover:text-foreground sm:px-3">
              {label}
            </a>
          </li>
        ))}
        <li className="ml-2">
          <a href="/fa/" lang="fa" hrefLang="fa" className="flex items-center gap-1.5 rounded-[6px] border border-foreground/30 px-2.5 py-1.5 text-foreground transition-colors hover:bg-secondary">
            <Languages size={15} aria-hidden /> فارسی
          </a>
        </li>
      </ul>
    </div>
  </nav>
);

export default Nav;

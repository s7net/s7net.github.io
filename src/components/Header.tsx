import type { CSSProperties } from "react";
import { Globe, Terminal } from "lucide-react";
import BuildStage from "@/components/BuildStage";
import Avatar from "@/components/Avatar";
import BrandIcon from "@/components/BrandIcon";
import Note from "@/components/Note";

const details = [
  { icon: <Terminal size={15} aria-hidden />, text: "DevOps engineer" },
  { icon: <BrandIcon name="github" size={15} />, text: "s7net", href: "https://github.com/s7net" },
  { icon: <Globe size={15} aria-hidden />, text: "s7net.ir", href: "https://s7net.ir" },
  { icon: <BrandIcon name="telegram" size={15} />, text: "@s7net", href: "https://t.me/s7net" },
];

const intro = { name: "Up and running", text: "Scroll to take the computer apart." };
const steps = [
  { name: "Motherboard", text: "Everything plugs into this." },
  { name: "CPU", text: "Runs every instruction." },
  { name: "Cooler", text: "Carries the heat away from the CPU." },
  { name: "RAM", text: "Holds what is running right now." },
  { name: "SSD", text: "Keeps the data when the power is off." },
  { name: "Graphics card", text: "Does thousands of small sums at once." },
  { name: "Power", text: "Without it, everything goes dark." },
];

const Header = () => (
  <header className="frame relative">
    <BuildStage intro={intro} steps={steps}>
      <div className="line-t relative flex items-stretch bg-background">
        <div className="shrink-0 border-r p-1.5">
          <Avatar alt="AmirHossein Soleimani's profile picture: a person lighting up the night sky with a torch" />
        </div>
        <h1 className="flex min-w-0 flex-1 flex-col">
          <span className="flex flex-1 items-center whitespace-nowrap px-4 py-3 font-mono text-[clamp(1.375rem,7.2vw,3.75rem)] font-medium leading-none tracking-[-0.05em] sm:px-5">
            <span className="anim typed inline-block" style={{ "--steps": 13 } as CSSProperties}>~/AmirHossein</span>
            <span aria-hidden className="anim caret" />
          </span>{" "}
          <span className="border-t px-4 font-normal tracking-normal py-2 text-sm text-muted-foreground sm:px-5 sm:text-base">
            I'm AmirHossein Soleimani. I run Linux servers and build tools for them.
          </span>
        </h1>
      </div>
    </BuildStage>

    <div aria-hidden className="hatch" />

    <ul className="grid gap-x-6 gap-y-3 p-4 font-mono text-sm sm:grid-cols-2 sm:p-5">
      {details.map(({ icon, text, href }) => (
        <li key={text} className="flex items-center gap-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[6px] border">
            {icon}
          </span>
          {href ? <a href={href} className="py-1 underline-offset-4 hover:underline">{text}</a> : text}
        </li>
      ))}
    </ul>
    <Note side="left" className="bottom-6">say hi on Telegram</Note>
  </header>
);

export default Header;

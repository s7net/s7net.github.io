import BrandIcon from "@/components/BrandIcon";
import Logo from "@/components/Logo";

const footerLinks = [
  ["Telegram", "https://t.me/s7net"],
  ["GitHub", "https://github.com/s7net"],
  ["Source of this site", "https://github.com/s7net/s7net.github.io"],
];

const Contact = () => (
  <footer id="contact">
    <div className="frame px-4 py-16 text-center sm:py-20">
    <h2 className="title-lg">Have a server problem?</h2>
    <p className="mx-auto mt-4 max-w-[50ch] leading-7 text-muted-foreground">
      Send me a message on Telegram. For bugs in a tool, open an issue on its repository.
    </p>
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      <a href="https://t.me/s7net" className="btn btn-main">
        <BrandIcon name="telegram" color="currentColor" /> Message me on Telegram
      </a>
      <a href="https://github.com/s7net" className="btn btn-quiet">
        <BrandIcon name="github" /> See my GitHub
      </a>
    </div>
    </div>
    <div className="border-t">
      <div className="frame flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 text-sm text-muted-foreground sm:px-5">
        <span className="flex items-center gap-2 font-mono text-foreground">
          ~/AmirHossein
          <Logo className="h-4 w-4" />
        </span>
        <ul className="flex flex-wrap gap-x-5">
          {footerLinks.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="block rounded py-1.5 transition-colors hover:text-foreground">{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);

export default Contact;

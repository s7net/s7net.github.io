import { Languages } from "lucide-react";
import Avatar from "@/components/Avatar";
import BuildStage from "@/components/BuildStage";
import BrandIcon from "@/components/BrandIcon";
import Chaos from "@/components/Chaos";
import Hall from "@/components/Hall";
import Journey from "@/components/Journey";
import OldComputer from "@/components/OldComputer";
import Floaters from "@/components/Floaters";
import InView from "@/components/InView";
import Logo from "@/components/Logo";
import Wordmark from "@/components/Wordmark";
import controlh from "@/assets/controlh.webp";
import monitorflare from "@/assets/monitorflare.webp";
import linuxcmd from "@/assets/linuxcmd.webp";
import ghabooli from "@/assets/ghabooli.webp";

const links = [
  { href: "#about", label: "درباره من", show: "hidden sm:block" },
  { href: "#experience", label: "سابقه کاری", show: "hidden sm:block" },
  { href: "#services", label: "خدمات", show: "hidden sm:block" },
  { href: "#work", label: "پروژه‌ها", show: "" },
  { href: "#contact", label: "تماس", show: "" },
];

const intro = { name: "کامل و روشن", text: "اسکرول کنید تا قطعه‌ها یکی‌یکی جدا شوند." };
const steps = [
  { name: "مادربرد", text: "همهٔ قطعه‌ها به این وصل می‌شوند." },
  { name: "پردازنده", text: "همهٔ دستورها را اجرا می‌کند." },
  { name: "خنک‌کننده", text: "گرمای پردازنده را بیرون می‌برد." },
  { name: "رم", text: "چیزهایی را که الان در حال اجراست نگه می‌دارد." },
  { name: "SSD", text: "داده‌ها را بعد از خاموش شدن هم نگه می‌دارد." },
  { name: "کارت گرافیک", text: "هزاران محاسبهٔ کوچک را هم‌زمان انجام می‌دهد." },
  { name: "برق", text: "بدون آن همه چیز خاموش می‌شود." },
];

const jobs = [
  { when: "اکنون", name: "کسب‌وکار شخصی", text: "از وقتی از ایران‌سرور بیرون آمدم برای خودم کار می‌کنم." },
  { when: "۱ سال", name: "ایران‌سرور", text: "یک سال کامل در این شرکت میزبانی وب کار کردم." },
];

const services = [
  { title: "راه‌اندازی سرور", text: "نصب، پیکربندی و ایمن‌سازی سرورهای لینوکسی، ابری یا اختصاصی." },
  { title: "انتشار خودکار", text: "بیلد، تست و انتشار خودکار با GitHub Actions یا GitLab CI." },
  { title: "زیرساخت به‌صورت کد", text: "محیط‌های تکرارپذیر با Docker، Kubernetes، Terraform و Ansible." },
  { title: "مانیتورینگ و هشدار", text: "متریک، لاگ و صفحهٔ وضعیت، همراه با پیام وقتی چیزی از کار می‌افتد." },
  { title: "بکاپ قابل بازگردانی", text: "بکاپ رمزنگاری‌شده و زمان‌بندی‌شده از دیتابیس و فایل‌ها، بیرون از سرور." },
  { title: "شبکه و کلادفلر", text: "فایروال، تونل، DNS، SSL و انتقال دامنه بین حساب‌ها." },
];

const projects = [
  {
    name: "ControlH",
    image: controlh,
    alt: "فهرست سرورهای یک پروژه در پنل ControlH، با دادهٔ نمایشی",
    text: "پنل وب برای سرورهای Hetzner Cloud: همهٔ پروژه‌ها، سرورها، IPها و فضای ذخیره‌سازی در یک صفحه، با دسترسی محدود برای هر مدیر. ربات تلگرام و بله هم دارد که خاموش شدن سرور و سررسید فاکتور را خبر می‌دهد. با یک دستور نصب می‌شود و دیتابیس نمی‌خواهد. این پنل فورک من از ErfJabs/Hector است.",
    href: "https://github.com/s7net/ControlH#install",
    action: "نصب ControlH",
  },
  {
    name: "MonitorFlare",
    image: monitorflare,
    alt: "صفحهٔ وضعیت MonitorFlare با آپتایم ۲۴ ساعت گذشته",
    text: "سایت، پورت، DNS و تاریخ انقضای SSL را بررسی می‌کند و در تلگرام، دیسکورد یا اسلک خبر می‌دهد. روی حساب کلادفلر خودتان اجرا می‌شود و سروری برای نگهداری ندارد. این نسخه فورک من از ByteHolic/MonitorFlare است و ایجنت آن را برای متریک سرور با Rust نوشته‌ام.",
    href: "https://monitorflare-installer.pages.dev",
    action: "نصب MonitorFlare",
  },
  {
    name: "LinuxCMD",
    image: linuxcmd,
    alt: "صفحهٔ اصلی LinuxCMD با پنگوئن و ترمینال داخل مرورگر",
    text: "مرجع فارسی لینوکس: بیش از ۱۶۹۰ دستور با توضیح تک‌تک گزینه‌ها، مأموریت‌های تمرینی و ترمینال شبیه‌سازی‌شده در مرورگر.",
    href: "https://linux-cmd-one.vercel.app",
    action: "باز کردن LinuxCMD",
  },
  {
    name: "Ghabooli",
    image: ghabooli,
    alt: "سه صفحه از بازی آموزش آیین‌نامهٔ قبولی",
    text: "آیین‌نامهٔ رانندگی ایران را با بازی یاد می‌دهد: ۲۸۳ تابلو، صحنه‌های حق تقدم و آزمون‌های کامل آزمایشی. آفلاین کار می‌کند و حساب کاربری نمی‌خواهد.",
    href: "https://ghabooli.pages.dev",
    action: "بازی قبولی",
  },
];

const title = "section-title !tracking-normal";

/** The Persian page at /fa/. Letter spacing stays normal here, because Persian letters join. */
const Fa = () => (
  <div lang="fa" dir="rtl" className="relative overflow-x-clip">
    <nav aria-label="اصلی" className="sticky top-0 z-20 border-b bg-background">
      <div className="relative mx-auto flex h-14 max-w-[800px] items-center justify-between px-4 sm:px-5">
        <a href="/fa/" className="flex items-center gap-2 rounded py-2 font-semibold sm:text-lg">
          امیرحسین
          <Logo className="h-5 w-5" />
        </a>
        <ul className="flex items-center text-sm">
          {links.map(({ href, label, show }) => (
            <li key={href} className={show}>
              {/* Persian letters sit low on the line, so lift them level with the Latin text */}
              <a href={href} className="block -translate-y-px whitespace-nowrap rounded px-1.5 py-2.5 text-muted-foreground transition-colors hover:text-foreground sm:px-3">
                {label}
              </a>
            </li>
          ))}
          <li className="mr-2">
            <a href="/" hrefLang="en" className="flex items-center gap-1.5 rounded-[6px] border border-foreground/30 px-2.5 py-1.5 text-foreground transition-colors hover:bg-secondary">
              <Languages size={15} aria-hidden /> <span className="-translate-y-px">انگلیسی</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>

    <InView>
      <header className="frame relative">
        <BuildStage intro={intro} steps={steps}>
          <div className="line-t relative flex items-stretch bg-background">
            <div className="shrink-0 border-l p-1.5">
              <Avatar alt="عکس پروفایل امیرحسین سلیمانی: کسی که با چراغ‌قوه آسمان شب را روشن کرده" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <h1 className="flex flex-1 items-center px-4 py-3 text-[clamp(1.375rem,7vw,3.5rem)] font-semibold leading-tight sm:px-5">
                امیرحسین سلیمانی
              </h1>
              <p className="border-t px-4 py-2 text-sm text-muted-foreground sm:px-5 sm:text-base">
                مهندس DevOps، معروف به s7net
              </p>
            </div>
          </div>
        </BuildStage>
      </header>
    </InView>

    <div className="relative">
      <Floaters />
      <main className="frame">
        <div aria-hidden className="hatch" />
        <section id="about">
          <h2 className={title}>درباره امیرحسین سلیمانی</h2>
          <div className="space-y-4 p-4 leading-8 text-muted-foreground sm:p-5">
            <p className="text-foreground">
              من امیرحسین سلیمانی هستم (<span lang="en" dir="ltr">AmirHossein Soleimani</span>)، مهندس DevOps، و
              در اینترنت با نام s7net شناخته می‌شوم. سرورهای لینوکسی را مدیریت می‌کنم، کارهای دور و برشان را
              خودکار می‌کنم و ابزارهایی را که در این مسیر می‌سازم منتشر می‌کنم. برنامه‌های آموزشی هم می‌سازم.
            </p>
            <p>
              کار من ساخت، استقرار، مانیتورینگ، بکاپ و اتصال سرورهای ابری و اختصاصی به هم است. وقتی ببینم کاری را
              دو بار انجام می‌دهم، برایش اسکریپت می‌نویسم؛ معمولاً با Bash ساده، چون روی هر سروری بدون نصب چیزی اجرا می‌شود.
            </p>
          </div>
        </section>

        <div aria-hidden className="hatch" />
        <section id="experience">
          <h2 className={title}>سابقه کاری</h2>
          <ol className="divide-y">
            {jobs.map(({ when, name, text }) => (
              <li key={name} className="grid grid-cols-[5.5rem_1fr] sm:grid-cols-[6rem_1fr]">
                <span className="px-4 py-4 text-muted-foreground sm:px-5">{when}</span>
                <div className="px-4 py-4 sm:border-r sm:px-5">
                  <h3 className="font-semibold">{name}</h3>
                  <p className="mt-1 text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div aria-hidden className="hatch" />
        <section id="services">
          <h2 className={title}>در چه کارهایی کمک می‌کنم</h2>
          <ul className="grid gap-px bg-border sm:grid-cols-2">
            {services.map(({ title, text }) => (
              <li key={title} className="bg-background p-4 sm:p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <div aria-hidden className="hatch" />
        <InView><Chaos fa /></InView>
        <Hall fa />

        <div aria-hidden className="hatch" />
        <section id="work" className="relative">
          <h2 className={title}>پروژه‌ها</h2>
          <div className="divide-y">
            {projects.map((p) => (
              <article key={p.name} className="grid gap-5 p-4 sm:grid-cols-2 sm:items-center sm:p-5">
                <img src={p.image} alt={p.alt} loading="lazy" className="aspect-[16/10] w-full rounded-lg border object-cover object-top" />
                <div>
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{p.text}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a href={p.href} className="btn btn-quiet">{p.action}</a>
                    <a href={`https://github.com/s7net/${p.name}`} className="text-link">{p.name} در گیت‌هاب</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <InView><Journey fa /></InView>

        <div aria-hidden className="hatch" />
        <InView><OldComputer fa /></InView>
        <div aria-hidden className="hatch" />
      </main>
    </div>

    <footer id="contact">
      <div className="frame px-4 py-16 text-center sm:py-20">
        <h2 className="title-lg !tracking-normal">سرورتان مشکلی دارد؟</h2>
        <p className="mx-auto mt-4 max-w-[50ch] leading-7 text-muted-foreground">در تلگرام به من پیام بدهید.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="https://t.me/s7net" className="btn btn-main"><BrandIcon name="telegram" /> پیام در تلگرام</a>
          <a href="https://github.com/s7net" className="btn btn-quiet"><BrandIcon name="github" /> گیت‌هاب من</a>
        </div>
      </div>
      <div dir="ltr" className="border-t"><Wordmark /></div>
    </footer>
  </div>
);

export default Fa;

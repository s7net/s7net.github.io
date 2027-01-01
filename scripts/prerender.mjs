// Writes the rendered pages into dist/index.html and dist/fa/index.html, so search engines read the text without running JavaScript.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { en, fa } from "../node_modules/.prerender/prerender.js";

// Every text must be found, so a change in index.html cannot leave the Persian page with English metadata.
const swap = (page, from, to) => {
  if (!page.includes(from)) throw new Error(`dist/index.html is missing: ${from}`);
  return page.replaceAll(from, () => to);
};
// email_off stops Cloudflare from turning "root@1.1.1.1" into "[email protected]".
const fill = (page, html) =>
  swap(page, '<div id="root"></div>', `<!--email_off--><div id="root">${html}</div><!--/email_off-->`);

const page = await readFile("dist/index.html", "utf8");
const description = page.match(/name="description" content="([^"]+)"/)[1];

const persian = [
  ['<html lang="en">', '<html lang="fa" dir="rtl">'],
  ["AmirHossein Soleimani (s7net) | DevOps engineer", "امیرحسین سلیمانی (s7net) | مهندس DevOps"],
  [description, "وب‌سایت شخصی امیرحسین سلیمانی (s7net)، مهندس DevOps: مدیریت سرور لینوکس، خودکارسازی، مانیتورینگ و ابزارهای متن‌باز. نمونه‌کارها، سابقهٔ کاری و راه تماس."],
  ['rel="canonical" href="https://s7net.ir/"', 'rel="canonical" href="https://s7net.ir/fa/"'],
  ['property="og:url" content="https://s7net.ir/"', 'property="og:url" content="https://s7net.ir/fa/"'],
  ['property="og:locale" content="en_US"', 'property="og:locale" content="fa_IR"'],
  ['property="og:locale:alternate" content="fa_IR"', 'property="og:locale:alternate" content="en_US"'],
  ['"@id": "https://s7net.ir/#page",\n            "url": "https://s7net.ir/"', '"@id": "https://s7net.ir/fa/#page",\n            "url": "https://s7net.ir/fa/"'],
  ['"inLanguage": "en"', '"inLanguage": "fa"'],
  ['"name": "AmirHossein Soleimani (s7net)"', '"name": "امیرحسین سلیمانی (s7net)"'],
  [
    '"name": "AmirHossein Soleimani",\n            "alternateName": ["امیرحسین سلیمانی", ',
    '"name": "امیرحسین سلیمانی",\n            "alternateName": ["AmirHossein Soleimani", ',
  ],
  ["DevOps engineer who runs Linux servers, automates the work around them and builds open source tools.", "مهندس DevOps که سرورهای لینوکسی را مدیریت و کارهایشان را خودکار می‌کند و ابزار متن‌باز می‌سازد."],
  ['"jobTitle": "DevOps engineer"', '"jobTitle": "مهندس DevOps"'],
].reduce((text, [from, to]) => swap(text, from, to), page);

await mkdir("dist/fa", { recursive: true });
await writeFile("dist/fa/index.html", fill(persian, fa));
await writeFile("dist/index.html", fill(page, en));

// Puts the rendered page into dist/index.html, so search engines read the text without running JavaScript.
import { readFile, writeFile } from "node:fs/promises";
import { html } from "../node_modules/.prerender/prerender.js";

const empty = '<div id="root"></div>';
const page = await readFile("dist/index.html", "utf8");
if (!page.includes(empty)) throw new Error("dist/index.html has no empty #root to fill");
if (!html.includes("امیرحسین سلیمانی")) throw new Error("The rendered page is missing its text");
await writeFile("dist/index.html", page.replace(empty, () => `<div id="root">${html}</div>`));

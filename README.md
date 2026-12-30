# s7net.ir

The personal site of AmirHossein Soleimani (امیرحسین سلیمانی), a DevOps engineer known online as s7net.

**[s7net.ir](https://s7net.ir)** · [GitHub](https://github.com/s7net) · [Telegram](https://t.me/s7net)

It is a single page with my work, tools, stack, experience and GitHub activity. The cube, the smaller cubes beside the page and the name in the footer are SVG drawings that react to the mouse. No 3D library is involved.

## Run it

You need Node.js 18 or newer.

```sh
git clone https://github.com/s7net/s7net.github.io.git
cd s7net.github.io
npm install
npm run dev
```

The site opens on http://localhost:8080.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Serves the finished build |
| `npm run lint` | Checks the code with ESLint |

## How it is built

React, TypeScript, Vite and Tailwind CSS.

| Path | What is in it |
| --- | --- |
| `src/pages/Index.tsx` | The order of the sections |
| `src/pages/Fa.tsx` | The Persian page at `/fa/` |
| `src/components` | One file for each section and drawing |
| `src/hooks/use-fold.ts` | The folding effect while scrolling |
| `src/index.css` | Colours, type and animations |
| `index.html` | Title, description and structured data for search engines |
| `scripts/contributions.mjs` | Fetches the GitHub contribution graph before each build |
| `scripts/prerender.mjs` | Writes both pages' text into the built HTML, so it can be read without JavaScript, and sets the Persian page's title and description |
| `functions/_middleware.js` | Redirects the site's other addresses to s7net.ir |

## Publishing

Every push to `main` is built and published by Cloudflare Pages, which serves s7net.ir. A GitHub Actions workflow also publishes to GitHub Pages, where visitors are sent on to s7net.ir. It runs once a week as well, to keep the contribution graph there current.

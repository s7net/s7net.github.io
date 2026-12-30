// Runs on Cloudflare Pages. Sends the site's other addresses to the main one, for good.
const others = ["www.s7net.ir", "skills.s7net.ir", "s7net-github-io.pages.dev"];

export const onRequest = ({ request, next }) => {
  const url = new URL(request.url);
  if (!others.includes(url.hostname)) return next();
  return Response.redirect(`https://s7net.ir${url.pathname}${url.search}`, 301);
};

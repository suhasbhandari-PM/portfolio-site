// robots.txt: everything may be crawled, by search engines and AI agents alike.
// On a project site (base /portfolio-site) crawlers only read robots.txt at the domain root, so this file mainly
// matters on a custom domain; the sitemap is also linked from every page's <head>.
export function GET({ site }: { site: URL }) {
  const base = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

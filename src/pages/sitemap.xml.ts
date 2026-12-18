// sitemap.xml: home, All work and every case study, built from the same data as the site.
import { getCollection } from 'astro:content';

export async function GET({ site }: { site: URL }) {
  const base = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  const projects = await getCollection('projects');
  const pages = ['', 'work/', ...projects.map((p) => `work/${p.id}/`)];
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((p) => `  <url><loc>${base}${p}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

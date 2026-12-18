// llms.txt: a plain index for AI agents (llmstxt.org format), built from the same data as the site.
import { getCollection } from 'astro:content';
import { byOrder } from '../lib';

export async function GET({ site }: { site: URL }) {
  const base = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  const projects = (await getCollection('projects')).sort(byOrder);
  const lines = [
    '# Suhas V Bhandari, AI Builder PM',
    '',
    '> Product manager at The Printers Mysore (Deccan Herald and Prajavani), Bengaluru. Builds AI systems the two newsrooms use every day and leads subscription and product launches. 9 years in consumer products, 6 in product management.',
    '',
    '## Resume',
    `- [Resume (Markdown)](${base}resume.md): full one-page resume as plain text`,
    `- [Resume (PDF)](${base}suhas-bhandari-ai-builder-pm.pdf)`,
    `- [All work](${base}work/): every project grouped by use case, with status and main result`,
    '',
    '## Case studies',
    ...projects.map((p) => `- [${p.data.title}](${base}work/${p.id}/): ${p.data.status}. ${p.data.tagline}`),
    '',
    '## Contact',
    '- Email: suhas.bhandari@gmail.com',
    '- LinkedIn: https://www.linkedin.com/in/suhas-v-bhandari/',
    '- GitHub: https://github.com/suhasbhandari-PM',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

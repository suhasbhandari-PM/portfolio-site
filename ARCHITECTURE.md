# Portfolio site: architecture

Public portfolio for Suhas Bhandari, positioned as an **AI Builder PM**. Static Astro site, deployed to GitHub Pages.
Agent rules (content limits, one-screen sections, CSS without overlapping rules) are in `AGENTS.md`.

## Source of truth

All project facts come from the master resume's Project Library
(`Port/tools/job-search-pipeline/resume/pm-cv-master.md`, private repo). This repo holds only the public subset, in
one data file: `src/data/projects.yaml`. Each entry has a `source` field naming the master section it was checked
against, and a short `tagline` (95 characters at most) for the home page; the full `summary` is used on its page.
`src/data/catalog.ts` lists every other piece of work in the master (earlier roles, smaller tools, plans) for the
All work page, and `src/data/career.ts` holds roles, captions and education. Captions use only facts from the master.

## Layout

```text
src/
  content.config.ts        schema for the projects collection (Astro file loader over projects.yaml)
  data/projects.yaml       every project: title, tagline, group, order, complexity, role, status, metrics, flow, parts, decisions, stack, links
  layouts/Base.astro       head, header with the desktop nav, bottom tab bar for phones, scroll highlight script
  components/Icon.astro    inline SVG icons for nav items
  data/catalog.ts          All work page: use-case groups and every item, case-study items by project id
  data/career.ts           roles with one-line captions, degrees, logo files
  pages/index.astro        home: nine one-screen sections
  pages/work/index.astro   All work: every item grouped by use case, with search, a status filter and jump chips
  pages/work/[slug].astro  one case-study page per project
  styles/global.css        tokens, section themes and every component
  lib.ts                   base-path URL helper, sort
public/favicon.svg
public/logos/             employer and university logos (taken from each brand's own site or its Wikipedia article)
public/growth-harness/    unlisted standalone pages (see Unlisted pages); docs in docs/growth-harness/, not served
.github/workflows/deploy.yml   build and deploy to GitHub Pages on push to main
```

## Home page

Nine sections, each exactly one screen (Education and Contact take their natural height on phones, `.fold-fit`) (`min-height: 100svh` minus the header and, on phones, the tab bar), each
with its own background theme:

| Section | Theme | Content |
|---|---|---|
| Home | dark | Headline, the three flagship systems as pipelines (phones: name and result on one line, steps below), the 2.35× launch line, actions |
| Systems | light | Three rows: result, then icon and name, tagline (desktop only), paper badges and complexity bars, round open button |
| How I build | turmeric | Stance on AI products (human in the loop or hard-coded rules, from the master), then four habits, each with an icon, the habit as heading, one real number and a short detail (detail hidden on phones) |
| Built | light | Price-board list of other hands-on builds with their main result; primary button to All work with the item count |
| Led | dark | Team launches with large results |
| Pilots | tint | Three columns: icon, status, key number, and a Built / Testing / Live stage track |
| Career | light | Vertical timeline: dates, rail, then company, role, a one-line caption and (desktop) a detail |
| Education | tint | Two degrees with logos |
| Contact | dark | Email, LinkedIn, GitHub, resume PDF and Markdown downloads |

Type and spacing scale with screen height (`svh` in `clamp()`), and `.short-hide` drops secondary lines on phones
shorter than 780px, so every section fits. Checked at 390x844, 360x740, 1366x768 and 1440x900; to re-check, run this
in the browser console and expect every value to be 0 or less:

```js
(() => { const t = document.querySelector('.top').offsetHeight, b = document.querySelector('.tabbar').offsetHeight;
  const fold = innerHeight - t - b; return [...document.querySelectorAll('[data-section]')]
  .map(s => `${s.id}:${Math.round(s.offsetHeight - fold)}`).join(' '); })()
```

Navigation: on desktop (1024px and wider) the header carries an All work button, icon links for six sections and a
Menu button; on phones a bottom bar (Home, Systems, How I build, Work, Menu) replaces it, with "Work" covering Built,
Led and Pilots. Menu opens a `<dialog>`: "On this page" (every section, two columns), "More" (All work, resume PDF, resume for AI
agents, each with a one-line description), then LinkedIn, GitHub and email; it is marked
current for the sections that only it lists. An IntersectionObserver marks the link for the section in the middle of
the screen with `aria-current`.

Clickable things always look clickable: launch results carry a bordered "Read case study" button; system rows,
board rows, pilot columns and All work items carry a round chevron button. Rows that do not link
anywhere have neither.

All work page (`/work/`): not bound by the one-screen rule. A dark header with resume downloads, search and a status filter (All,
Live, Pilots and plans), a sticky row of group chips that jump to each group and follow the scroll, then every item
with its status, one line, organisation and main figure. Filtering hides empty groups and updates chip counts.

Motion: one moment only. The hero pipeline lines draw in one after another on load; reduced motion turns it off.
No blocking intro animation, because it would delay the first-screen value (decision 2026-12-18).

Case-study page: a dark header (title, status, role, publication, complexity, results, summary, links), then
How it's built (numbered steps, since the pipeline is a sequence) on light, What's inside on tint, and Trade-offs with
the stack on turmeric. Sections without data are left out.

## Visual system

Grounded in the subject (AI systems for two Karnataka newsrooms) and the user's own microsites, and deliberately away
from generic templates (no cream-and-serif look, no all-caps labels, no identical rounded cards, no arrow links).

- Colour (2026-12-18, after the user passed on green, then plum, and asked for fewer colours): three site tokens,
  ink `#1b1d22`, white `#ffffff` and turmeric `#f2ae12`, the only colour values besides the two publication colours.
  Sections change by going dark, light, turmeric tint or full turmeric, never by switching hue. Each theme sets
  `--bg`, `--fg`, `--accent` (links, buttons), `--figure` (metric text) and `--mark`; muted text and rules are
  `color-mix()` blends. On light grounds metrics are ink with a turmeric highlighter mark behind them (turmeric text
  fails contrast on white); on dark grounds metrics are turmeric. The focus ring uses the section's text colour.
- Rupee values from the master may appear except subscription and ePaper revenue (user decision 2026-12-18), so the
  microsites show about ₹75 lakh; the student plan and app quote appear in All work.
- Publications: Deccan Herald teal `#0091ac` and Prajavani red `#b82831` (from `Experiments/CMS Widgets/brand/
  BRAND.md`) appear only as the underline of a publication badge, a white tile with the paper's real logo. Badges mark
  which paper a piece of work is for: hero kicker, Systems bands, case-study headers, All work items.
- Every project has a line icon depicting the work (`icon` in projects.yaml), shown in the hero pipelines, Systems,
  Built, Led, Pilots and All work.
- Metrics on light grounds sit on a solid turmeric highlighter block.
- Metrics outrank headings: `--fs-figure` tops out at 56px, `--fs-h2` at 40px (from an independent review,
  2026-12-18).
- Type: Schibsted Grotesk (a grotesk made for a news publisher) for headlines, labels and numbers; Newsreader (a serif
  made for reading news) for body text.
- Per-section layout borrows from the DH Premium for Students page: one screen per section, each with its own
  background.

## Downloads for people and AI agents

- `public/suhas-bhandari-ai-builder-pm.pdf` and `public/resume.md` are generated by `python tools/downloads.py` from the
  private AI Builder resume (`resume/pm-cv-ai-builder.md` in Job-Search-Pipeline), with the phone number removed;
  the script stops if a phone number or a monthly subscription revenue figure appears. Rupee values are allowed
  except subscription and ePaper revenue (user decision 2026-12-18). Re-run it after that resume changes.
- `/llms.txt` (`src/pages/llms.txt.ts`) is an llmstxt.org-style index built from the project data: resume links,
  every case study with status and tagline, contact. Pages also link the Markdown resume with `rel="alternate"`.
- Agents read pages top-down, and on a project site `llms.txt` is not at the domain root where agents look. So the
  first thing in every page body is a pair of links to `resume.md` and `llms.txt`, kept off screen until focused
  (the skip-link pattern), and the home meta description names `resume.md`.

## Search and link previews

- `Base.astro` writes the title, description, canonical URL, Open Graph and Twitter tags on every page. Pages pass
  `title` and `description`; case studies also pass `type="article"` and use their one-line tagline as the
  description (kept under about 160 characters so search results do not cut it).
- One shared preview image, `public/og.png` (1200x630). Its source is `tools/og.html`: open it in Chrome at a
  1200x630 viewport and screenshot it to `public/og.png`. Change it when the headline or the three results change.
- The home page passes a `schema` prop: JSON-LD `ProfilePage` with a `Person` (job, employer and degrees from
  `career.ts`, LinkedIn and GitHub as `sameAs`).
- `src/pages/sitemap.xml.ts` lists home, All work and every case study; each page links it in `<head>`.
  `src/pages/robots.txt.ts` allows everything. On the `/portfolio-site` project URL crawlers read robots.txt only at
  the domain root, so submit the sitemap in Google Search Console; robots.txt starts to count on a custom domain.

## Unlisted pages

- `public/growth-harness/index.html` (growth harness system map for DH and PV) and `public/growth-harness/sage-sygnal.html`
  (AlphaSygnal's Sage and Sygnal applied to subscriber retention): standalone HTML for interviews, served at
  `/portfolio-site/growth-harness/`. Public by link, but no nav item, card, project entry or sitemap entry points to
  them (user decision 2026-12-20). They are not built by Astro and do not use `global.css`; they borrow the site's type (Schibsted Grotesk, Newsreader), ink rules and sharp corners but keep their own colours. The system map has four goal tabs (Search reach, Subscription revenue, Quality sign-ups, Ad yield) and uses Sygnal's step names for its loop. Source notes are in
  `docs/growth-harness/`. Public-content limits apply: subscription revenue only as percentages or multiples.

## Build and deploy

```bash
npm install
npm run dev        # http://localhost:4321/portfolio-site/
npm run build      # static output in dist/
```

`astro.config.mjs` reads `SITE` and `BASE` from the environment (defaults: `https://suhasbhandari-pm.github.io`,
`/portfolio-site`). For a custom domain, set `BASE=/` and add `public/CNAME`.

GitHub setup (once): create the repo `portfolio-site` under the GitHub account, push `main`, then Settings → Pages →
Source: GitHub Actions.

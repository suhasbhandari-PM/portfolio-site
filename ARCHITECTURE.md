# Portfolio site: architecture

Public portfolio for Suhas Bhandari, positioned as an **AI Builder PM**. Static Astro site, deployed to GitHub Pages.
Agent rules (content limits, one-screen sections, CSS without overlapping rules) are in `AGENTS.md`.

## Source of truth

All project facts come from the master resume's Project Library
(`Port/tools/job-search-pipeline/resume/pm-cv-master.md`, private repo). This repo holds only the public subset, in
one data file: `src/data/projects.yaml`. Each entry has a `source` field naming the master section it was checked
against, and a short `tagline` (95 characters at most) for the home page; the full `summary` is used on its page.

## Layout

```text
src/
  content.config.ts        schema for the projects collection (Astro file loader over projects.yaml)
  data/projects.yaml       every project: title, tagline, group, order, complexity, role, status, metrics, flow, parts, decisions, stack, links
  layouts/Base.astro       head, header with the desktop nav, bottom tab bar for phones, scroll highlight script
  components/Icon.astro    inline SVG icons for nav items
  pages/index.astro        home: seven one-screen sections
  pages/work/[slug].astro  one case-study page per project
  styles/global.css        tokens, section themes and every component
  lib.ts                   base-path URL helper, sort
public/favicon.svg
.github/workflows/deploy.yml   build and deploy to GitHub Pages on push to main
```

## Home page

Seven sections, each exactly one screen (`min-height: 100svh` minus the header and, on phones, the tab bar), each
with its own background theme:

| Section | Theme | Content |
|---|---|---|
| Home | betel green | Headline, the three flagship systems drawn as pipelines with their results, the 2.35× launch line, actions |
| Systems | jasmine white | Three colour-keyed bands: result, title, tagline, role, build complexity (five bars) |
| How I build | turmeric | Four working principles: multi-agent AI coding, evals pick the model, known cost per call, planned failure |
| Built | white | Price-board list of other hands-on builds with their main result |
| Led | kumkum red | Team launches with large results |
| Pilots | plum tint | Price-board list of work that is not live, each with its status |
| Contact | ink | Email, LinkedIn, GitHub |

Type and spacing scale with screen height (`svh` in `clamp()`), and `.short-hide` drops secondary lines on phones
shorter than 780px, so every section fits. Checked at 390x844, 360x740, 1366x768 and 1440x900; to re-check, run this
in the browser console and expect every value to be 0 or less:

```js
(() => { const t = document.querySelector('.top').offsetHeight, b = document.querySelector('.tabbar').offsetHeight;
  const fold = innerHeight - t - b; return [...document.querySelectorAll('[data-section]')]
  .map(s => `${s.id}:${Math.round(s.offsetHeight - fold)}`).join(' '); })()
```

Navigation: on desktop (900px and wider) the header carries icon links for six sections; on phones a five-tab bottom
bar (Home, Systems, How I build, Work, Contact) replaces it, with "Work" covering Built, Led and Pilots. An
IntersectionObserver marks the link for the section in the middle of the screen with `aria-current`.

Motion: one moment only. The hero pipeline lines draw in one after another on load; reduced motion turns it off.
No blocking intro animation, because it would delay the first-screen value (decision 2026-12-18).

Case-study page: a green header (title, status, role, publication, complexity, results, summary, links), then
How it's built (numbered steps, since the pipeline is a sequence), What's inside, and Trade-offs with the stack on
turmeric. Sections without data are left out.

## Visual system

Grounded in the subject (AI systems for two Karnataka newsrooms) and the user's own microsites, and deliberately away
from generic templates (no cream-and-serif look, no all-caps labels, no identical rounded cards, no arrow links).

- Palette from the Maduve Habba microsite: betel green `#0d4636`, turmeric `#f2ae12`, kumkum `#b0142c`, plum
  `#8e2c6b`, jasmine white `#fafdf6`, ink `#2c1025`.
- Type: Schibsted Grotesk (a grotesk made for a news publisher) for headlines, labels and numbers; Newsreader (a serif
  made for reading news) for body text.
- Per-section layout borrows from the DH Premium for Students page: one screen per section, each with its own
  background.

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

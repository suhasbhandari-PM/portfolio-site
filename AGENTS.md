# portfolio-site: agent rules

Workspace rules (`Downloads/Claude/AGENTS.md`) and Port rules (`Port/AGENTS.md`) also apply. Design and content
decisions are in `ARCHITECTURE.md`.

## Content

- Every fact in `src/data/projects.yaml`, `src/data/catalog.ts` and `src/data/career.ts` must trace to the master resume's Project Library
  (`Port/tools/job-search-pipeline/resume/pm-cv-master.md`). Change the master first, then this file.
- Public-site limits: rupee values from the master may be shown, except subscription and ePaper revenue, which stay
  as percentages or multiples (user decision 2026-12-18); no internal machine addresses, editor
  names, unpublished stories or keys; anything not live is labelled Pilot or "Built, not live".

## Layout

- Every home-page section fills exactly one screen on phones and desktops, except Education and Contact, which take
  their natural height on phones (`.fold-fit`, user decision 2026-12-18) because their content is short. Check with the measuring script in
  `ARCHITECTURE.md` at 390x844, 360x740, 1366x768 and 1440x900 after any content or style change.
- Each section has its own background theme; two neighbouring sections never share one.

## CSS: no overlapping rules

All styles live in `src/styles/global.css`. Keep it free of patchwork:

- Tokens only in `:root`. Section themes (`.theme-*`) set colour variables only (`--bg`, `--fg`, `--accent`,
  `--figure`; `--muted` and `--rule` are mixed from them) and never style a component.
- One block per element, with flat class selectors. A component's responsive and short-screen variants sit directly
  after its base block. No descendant selectors that restyle another component, no element selectors competing with
  classes, no `!important`, no inline styles except CSS custom properties passed from data.
- To change a component, edit its own block. If two blocks set the same property on the same element, merge them
  in the same change. Delete rules for classes that are no longer used.
- Shared behaviour gets one utility (for example `.short-hide`), not a copy per component. Utilities sit at the end of the file so they
  win over component display values without `!important`.
- Colours: only the brand tokens in `:root` hold colour values (five site colours, white for logo tiles, and the
  Deccan Herald and Prajavani colours, which are used only on publication badges). Everything else references a token or a
  `color-mix()` of tokens. Do not add a new hex value; if a new colour seems needed, ask first.

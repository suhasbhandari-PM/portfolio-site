# Growth Harness for Deccan Herald and Prajavani

Status: **concept and design (not built as one system).** Several building blocks already run in production; see `CURRENT-STATE.md`. Started 2026-12-20.

## The idea

Give the system a business goal, not a task. One data foundation for DH and PV (content, traffic, search, ads, subscriptions), one shared set of metric definitions, and goals agreed with editorial, subscription and ad ops teams. A goal-seeking loop then watches the data, proposes actions (on-site changes, push, email, WhatsApp), sends them to a person for approval, measures them against a holdout and learns.

It applies the "harness" model (an objective, the data and context, decision rules, human checkpoints, measurement) to a newsroom business with three goals that pull against each other.

## Files

Pages are served from `public/growth-harness/` (unlisted: no link, nav item, card or sitemap entry points to them). These docs live in `docs/growth-harness/` and are not served.

- `index.html`: two-fold desktop diagram. Shows every component with its status (live, pilot, built not live, to build) and three harnesses (search reach, subscriptions, ad yield). Open it in a browser.
- `sage-sygnal.html`: one screen showing my understanding of AlphaSygnal's Sage (build) and Sygnal (run) steps, worked through on one goal: subscriber retention. Each step pairs their product's description with my plan for DH and PV, plus the lender equivalent.
- `ARCHITECTURE.md`: the target system, layer by layer, with a diagram.
- `CURRENT-STATE.md`: what already exists in my work for each layer, and the gaps.
- `PITCH.md`: a 2 to 3 minute walkthrough for interviews, with the bank analogy.

## Rules for this folder

- Facts about shipped work come from the master resume's Project Library (`Port/tools/job-search-pipeline/resume/pm-cv-master.md`). Nothing here is an outcome until it ships and is measured.
- Anything proposed is marked as proposed. No invented metrics.

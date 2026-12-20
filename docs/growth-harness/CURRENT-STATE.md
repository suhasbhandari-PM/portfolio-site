# Where I Already Am

Each layer of `ARCHITECTURE.md`, with what already exists in my work at DH and PV and what is missing. Facts come from the master resume's Project Library (checked 2026-12-20). "Live" means in production; "pilot" means not live yet.

## 1. Sources

| Source | Already connected | Where |
|---|---|---|
| Quintype CMS | Yes. Story archive synced every 15 minutes (18,062 active DH and about 57,170 active PV stories, 19 Nov 2026) | Also Read archive (live) |
| GA4 | Yes. Realtime boards every 5 minutes, daily traffic puller, story dashboards blending GA4 with CMS metadata | Newsroom data platform, Editorial Insights (live) |
| GA4 events | Yes. GTM events for story analytics, login wall, ePaper funnel (plan, review and pay, payment failure) | GTM event setup (live) |
| Search Console | Yes. Used in data chat and for project impact pulls | Data chat (pilot) |
| AccessType + Razorpay | Yes. Sync and matching of AT and RP records, renewal-aware search | Payments and reconciliation tooling (live) |
| Google Ad Manager | No | Gap |
| Paid marketing platforms | No. Spend is known from the revenue analysis (August: about 45 of about 290 extra new subscribers came from paid marketing) but not connected | Gap |
| Messaging engagement | No reader messaging yet | Gap |

## 2. Warehouse

- Have: a token-protected LAN data API serving stories, embeddings, similar stories and daily traffic to other tools.
- Gap: no BigQuery warehouse; data sits in separate tools; no identity join across GA4, SSO, AT and RP.

## 3. Semantic layer

- Have: shared definitions inside individual tools, such as story vs non-story traffic, traffic source views, and story lifecycle classes (spike-and-die, slow burn, evergreen) in the editorial dashboards. Data chat checks every number against the query result.
- Gap: no single agreed set of definitions across editorial, subscription and ad ops.

## 4. Objectives and guardrails

- Have: I own the subscription goals (ePaper revamp, premium launch) and work with editorial daily. Publication-specific rules for AI already exist: SEO generation is blocked when a publication's required prompt is missing.
- Gap: no written objective-plus-guardrails per team; ad ops goals not yet in my scope.

## 5. Harness loop

| Step | What exists | Where |
|---|---|---|
| Observe | Realtime boards with trending topics and an alert feed; Discover predictions scoring every PV story before publishing (shadow mode from 16 Dec 2026) | Data platform (live); Discover predictions (pilot) |
| Propose | AI suggestions editors pick from: Also Read picks, SEO, infographics; rule-based Kannada price drafts | CMS tools, Also Read (live); Dharane engine (pilot) |
| Steer (human approval) | Editors approve AI output inside the CMS; Dharane drafts go to an editor desk (To do, Published, Not using) and are never auto-published | CMS tools (live); Dharane (pilot) |
| Measure | Self-built A/B testing tool (traffic splits, conversion goals, lift vs control); funnel events in GA4; revenue tracker | A/B tool (standalone project); GTM; Revenue Tracker |
| Learn | Offline evaluations to pick models (PV embedding switch raised AUC 0.61 to 0.88); staged cutover with rollback; daily usage email | Also Read (live) |

Gap: no loop yet that runs an objective end to end, with holdouts as standard.

## 6. Action channels

| Channel | State |
|---|---|
| On-site (paywall, meter, login wall, modules) | I've shipped these by hand: freemium ePaper, premium paywall and entry points, login wall redesign, homepage Home Top with premium block |
| Front-end proposals | I build front-end work with AI coding agents today; not connected to a loop |
| Push | Morning web push for the calendar built on a branch, not live |
| Email | Only internal emails (usage reports, alerts); no reader email trigger |
| WhatsApp | Share flows only (greeting cards, paste helper); no business messaging |
| Editorial in the CMS | Live: the CMS extension is the place editors act on AI suggestions |

## Summary

- **Already in place:** data from CMS, GA4, Search Console and AT/RP; AI that editors approve inside their workflow; evaluation and rollback habits; an A/B tool; ownership of subscription goals.
- **To build:** BigQuery and the identity join, GAM data, agreed definitions across teams, one objective-driven loop with holdouts, and reader messaging (push, email, WhatsApp) with consent and contact limits.

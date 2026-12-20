<!-- Resume of Suhas V Bhandari, AI Builder PM. Plain Markdown for people and AI agents. Every project here has a case study on the portfolio site; the PDF is suhas-bhandari-ai-builder-pm.pdf. -->

# Suhas V Bhandari
### AI Builder PM

Bengaluru| suhas.bhandari@gmail.com | [linkedin.com/in/suhas-v-bhandari](https://www.linkedin.com/in/suhas-v-bhandari/) | [github.com/suhasbhandari-PM](https://github.com/suhasbhandari-PM)

## Profile

Product Manager who builds and runs AI systems in production. Built a newsroom AI platform, a CMS AI tool suite and an LLM-assisted Kannada calendar, all in daily use at Deccan Herald and Prajavani. Builds with Claude Code, Codex and OpenCode in multi-agent setups. Designs AI products with a person in the loop or hard-coded rules, so they hold up when models change. 9 years in consumer products, 6 of them in product management.

## Skills

**AI/LLM:** embeddings and semantic search, LLM grading and evaluation (precision, recall, kappa), model selection and cost tracking, prompt governance, OpenRouter | **AI coding:** Claude Code, Codex, OpenCode; multi-agent setups with planner, researcher and implementer subagents, task routing to cheaper models, agent rule files in 46 projects and custom skills for repeat jobs | **Build:** Python, JavaScript, Google Apps Script, Chrome Extensions, HTML/CSS, Supabase, Cloudflare Pages, GitHub Actions, Remotion, D3 | **Analytics:** GA4 and Search Console APIs, Mixpanel, Google Tag Manager, dataLayer design | **PM:** discovery, PRDs, user interviews, roadmaps, stakeholder management

## Professional Experience

### Product Manager | The Printers Mysore Pvt Ltd (Deccan Herald and Prajavani) | Bengaluru | 12/2024 - Present
Product team of 8 (3 developers, 2 QA, 1 designer, 1 APM, 1 data analyst) | ~12M monthly users across both properties | line manager of an APM and an Assistant Manager, UI/UX Design

#### Systems built hands-on, most complex first

- **Also Read newsroom AI platform:** built an editor-facing related-story recommender instead of buying Quintype's add-on (about $300 a month), now used on about 500 articles a day for a few dollars a month in API fees
  - Embedding search over a rolling 90-day archive (about 18,000 DH and 57,000 PV stories), separate model and index per publication
  - Chose models through offline evaluations: blinded suitability grading and recall audits; moving PV to Qwen3 embeddings raised good-vs-bad separation (AUC) from 0.61 to 0.88
  - LLM grading on PV (Gemini 2.5 Flash): grades the top 30 and serves up to 5; strong picks were 93.7% good against 77% overall on 500 editor-judged picks, at about $0.0025 a story, with fallback to plain ranking if the call fails
  - Supervised local services with staged refresh, blue-green cutover, rollback and alerts; the archive also feeds a data API and GA4 realtime boards used by editorial daily
- **CMS AI tool suite (Chrome extension, hosted editor, Supabase, LLM proxy):** SEO and infographic generation with publication-specific prompts held in Google Sheets and a per-user model choice; a carousel editor with Remotion reels and a QR hand-off for social posting; articles with SEO from 30% to 95%, traffic up 30% in 5 months, carousels from 20 minutes to 3 ([demo](https://drive.google.com/file/d/1hqH_kOB3VAl_WiwJZMfUgaA9-m2KOELI/view?usp=drive_link))
- **Kannada calendar and Panchanga, designed and built alone** ([live](https://www.prajavani.net/calendar)): 1,948 bureau events across 31 districts entered through Google Forms, routed by Apps Script, with an LLM paste-import for printed lists; tested 4-hourly builds; Panchanga from print PDF and Word sources, checked against computed sun times; weekly search clicks 0 to 368 in five weeks
- **Print-to-digital pipeline:** ingests print ePaper copy, uses an LLM layer for SEO and section assignment, and feeds a wirefeed the CMS ingests automatically; removed manual work that took about 70% of the digital desk's time
- **Namma Krishi Prices** ([live](https://www.prajavani.net/agriculture/dharane)): daily scraper for 147 commodities across 177 markets, bilingual static site with embeds for stories; built while directing an APM and a designer; weekly search clicks from 2 to 1,597, about 2,000 to 2,500 weekly users
- **Election widgets for Bihar and five 2026 state elections:** D3 constituency maps, live seat tallies and key-battle cards, with Apps Script as a secure data layer and live/static cache split; 200K users during live coverage ([demo](https://dh-sandbox-web.quintype.io/assam-elections-2026-lp))
- **Data tools:** hourly editorial analytics dashboard with story lifecycle classes ([demo](https://suhasbhandari-pm.github.io/Editorial-Insights-Public/)); Razorpay and AccessType reconciliation ([demo](https://suhasbhandari-pm.github.io/Razorpay-AT-Public/))

#### Products led

- **Subscriptions:** led the ePaper revamp (mobile-first, freemium, OTP login, one payment gateway) and premium launch for DH and PV; subscription revenue about 2.35x the pre-revamp level, DH yearly sign-ups from about 37 to 88 a month
- **Sponsored microsites:** ideated and built festival and event microsites (Mysuru Dasara, Deepawali, Ugadi, a wedding hub); about ₹75 lakh in sponsorship revenue

#### Pilots (not yet live)

- Google Discover predictions: calibrated LightGBM model scoring every PV story before publishing; in an 11-week walk-forward backtest, 82% of web stories rated "high" reached 1,500+ Discover clicks; shadow mode from Dec 2026
- Dharane crop-price engine (rule-based Kannada articles and social cards, POC with editorial); AQI widgets and article engine from 42 stations (built)

### Associate Product Manager | Greater Than Educational Technologies (Narayana Group edtech) | Bengaluru | 11/2022 - 11/2024
Moved from content-led product development into a formal product management role.

- Managed 0-to-1 development of the UPSC Navigator website; found weak organic search in GA analysis and drove a 300% organic traffic increase; 11K active users, about 800 daily
- Defined the paid UPSC app and scoped retention features from Mixpanel analysis and user interviews (PRDs, wireframes, UX flows)

### Director | BYJU'S (Think & Learn Pvt. Ltd.) | Bengaluru | 04/2017 - 10/2022
Promoted from Product Development Associate through Senior PDA, Lead Director and Associate Director to Director.

- Led engagement-first learning products reaching over 7 lakh students: interactive science experiments (5-6 lakh students), hybrid print and app workbooks (2 lakh), game-based modules with 80% completion

## Education

M.Sc. Microbiology | Friedrich Schiller University, Jena, Germany | 2014 - 2017
B.E Biotechnology | RV College of Engineering, Bangalore, India | 2009 - 2013

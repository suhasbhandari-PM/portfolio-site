// Every piece of work in the master resume (Professional Experience, Standalone Projects and the Project Library,
// "Not live yet" included), grouped by use case for the All work page.
// Items with a case study only name the project id: title, line, status and figure come from projects.yaml.
// Public-site limits apply (see AGENTS.md): no subscription or ePaper revenue in rupees, no machine addresses or editor names.

export interface Group { id: string; label: string; intro: string }
export interface Item {
  group: string;
  project?: string;      // id in projects.yaml; links to its case study
  title?: string;
  line?: string;
  status?: string;
  figure?: string;
  org?: string;
  link?: string;         // external link when there is no case study
}

export const groups: Group[] = [
  { id: 'ai', label: 'AI and automation', intro: 'LLM, embedding and rule-based systems that take repeat work off the newsroom desk.' },
  { id: 'reader', label: 'Data products for readers', intro: 'Live data turned into pages and widgets readers come back to.' },
  { id: 'revenue', label: 'Subscriptions and revenue', intro: 'Paywalls, premium plans, sponsored sites and the plans for what comes next.' },
  { id: 'analytics', label: 'Analytics and internal tools', intro: 'Dashboards, tracking and tools that answer questions without waiting on a report.' },
  { id: 'ux', label: 'Reader experience', intro: 'Login, live blogs, homepage blocks and shared design.' },
  { id: 'learning', label: 'Learning products', intro: 'Edtech work at Narayana and BYJU\'S, before news.' },
];

const tpml = 'Deccan Herald and Prajavani';

export const items: Item[] = [
  // AI and automation
  { group: 'ai', project: 'also-read' },
  { group: 'ai', project: 'cms-tools' },
  { group: 'ai', project: 'print-to-digital' },
  { group: 'ai', title: 'Current affairs quiz automator', line: "Spreadsheet to published quiz for Prajavani's daily current affairs quiz, through a browser extension.", status: 'In daily use', figure: '~1 hr a day saved', org: 'Prajavani' },
  { group: 'ai', title: 'Data chat', line: 'Editors ask a question and get a chart; the server checks every number against the query. Grew out of Ask the Archive.', status: 'Pilot', org: tpml },
  { group: 'ai', project: 'discover' },
  { group: 'ai', project: 'dharane' },
  { group: 'ai', title: 'Multi-agent coding setup', line: 'How the tools on this site get built: planner, researcher and implementer agents in Claude Code, Codex and OpenCode, a rule file per project, and custom skills for repeat jobs such as resizing one ad into every format.', status: 'In daily use', figure: '46 projects', org: tpml },
  { group: 'ai', title: 'Story success predictor', line: 'Model that predicts whether a Deccan Herald story reaches 2,000 users, tested on time-based splits with an abstain band.', status: 'Experiment', org: 'Deccan Herald' },

  // Data products for readers
  { group: 'reader', project: 'calendar' },
  { group: 'reader', project: 'namma-krishi' },
  { group: 'reader', project: 'elections' },
  { group: 'reader', project: 'aqi' },

  // Subscriptions and revenue
  { group: 'revenue', project: 'subscriptions' },
  { group: 'revenue', project: 'microsites' },
  { group: 'revenue', title: 'Deccan Herald Home Top with Premium', line: 'New homepage top combining top stories with a premium block. The first shipped piece of the site revamp.', status: 'Live', org: 'Deccan Herald' },
  { group: 'revenue', title: 'Nav Bar V2 and Prajavani Home Top', line: 'The next revamp pieces: premium and ePaper entry points in navigation and on the homepage.', status: 'Built, not live', org: tpml },
  { group: 'revenue', title: 'Premium for students', line: 'Landing pages for an exam-focused student plan on both brands, at ₹699 with ₹1,999 shown struck through.', status: 'Built, not live', org: tpml },
  { group: 'revenue', title: 'Sudha and Mayura digital magazines', line: 'Prototype reader and bundle plan for two print-only magazines.', status: 'In discussion', org: 'The Printers Mysore' },
  { group: 'revenue', title: 'App revamp', line: 'Plan to bring premium, ads and payments to the apps. Build (about 7 months) weighed against buying Quintype\'s app service at ₹80,000 a month.', status: 'Planning', org: tpml },

  // Analytics and internal tools
  { group: 'analytics', project: 'editorial-insights' },
  { group: 'analytics', project: 'reconciliation' },
  { group: 'analytics', title: 'Realtime traffic boards and data API', line: 'GA4 boards refreshed every 5 minutes, trending topics grouped by embeddings, and a protected API serving story data to other office tools.', status: 'In daily use', org: tpml },
  { group: 'analytics', title: 'Editorial productivity dashboard', line: 'Hourly CMS activity per story (first publish, republish, corrections) alongside traffic.', status: 'Running', org: tpml },
  { group: 'analytics', title: 'Event tracking with Google Tag Manager', line: 'Events across web, AMP, login wall and the ePaper purchase journey. Its data helped retire two cluttering recommendation features.', status: 'Live', org: tpml },
  { group: 'analytics', title: 'SEO dashboard and content scraper', line: 'Google Trends topics with ranking checks, and a desktop tool that pulls story metadata for SEO audits.', status: 'Built', org: tpml },
  { group: 'analytics', title: 'A/B testing tool', line: 'Self-hosted platform: point-and-click variants, traffic splits, goal tracking and an uplift dashboard.', status: 'Side project', org: 'Open source', link: 'https://github.com/suhasbhandari-PM/ab-testing-tool' },
  { group: 'analytics', title: 'Planned analyses', line: 'Scroll depth by page type, homepage click-through by block, and a shorter login and signup flow.', status: 'Planned', org: tpml },

  // Reader experience
  { group: 'ux', title: 'Login wall and meter notifications', line: 'Login wall and meter UX, with a 2026 redesign: mobile OTP sheet, new counter and consent copy.', status: 'Live', org: 'Deccan Herald' },
  { group: 'ux', title: 'Live blog revamp', line: 'Improvements to live coverage pages.', status: 'Live', org: tpml },
  { group: 'ux', title: 'Special events homepage block', line: 'A homepage block for elections, disasters and big news, with an embed-code generator for editors.', status: 'Live', org: tpml },
  { group: 'ux', title: 'Sign-in revamp prototypes', line: 'Login prototypes shaped by the real sign-in mix: 98% of logins use Google one-tap sign-in.', status: 'Prototype', org: 'Deccan Herald' },
  { group: 'ux', title: 'Shared editorial design system', line: 'One style guide and set of home, section and article templates for both brands. Now part of the site revamp.', status: 'Folded into revamp', org: tpml },
  { group: 'ux', title: 'Civic issues hub', line: 'Map, list and report views with an issue lifecycle, for location-accurate civic reporting.', status: 'Concept', org: tpml },

  // Learning products
  { group: 'learning', title: 'UPSC Navigator website', line: 'Took it from zero to launch as the way into the paid UPSC app: listings, search, recommendations and SEO fixes.', status: 'Shipped', figure: '+300% search traffic', org: 'Narayana' },
  { group: 'learning', title: 'Paid UPSC app', line: 'Defined the product: onboarding, packages, live classes, doubt-solving, tests, rankings and upsell.', status: 'Defined', org: 'Narayana' },
  { group: 'learning', title: 'Timetable-based recommendations', line: 'Found where content discovery dropped off in the nLearn app, then designed recommendations from school timetables.', status: 'Designed', org: 'Narayana' },
  { group: 'learning', title: 'Gamified quiz module', line: 'Streaks, tiers, seasons and leaderboards, designed to lift weekly retention from about 15%.', status: 'Designed', org: 'Narayana' },
  { group: 'learning', title: 'Experiential science product', line: 'Students ran experiments, made predictions and watched outcomes in the app instead of watching lectures.', status: 'Shipped', figure: '5-6 lakh students', org: "BYJU'S" },
  { group: 'learning', title: 'Hybrid workbooks, grades 6 to 8', line: 'Print workbooks with app companions built to surface and fix common misconceptions.', status: 'Shipped', figure: '2 lakh students', org: "BYJU'S" },
  { group: 'learning', title: 'Game-based learning modules', line: 'Interactive modules placed inside learning journeys, piloted and then scaled.', status: 'Shipped', figure: '80% completion', org: "BYJU'S" },
  { group: 'learning', title: 'Engagement-first learning journeys', line: 'Journeys built around participation and curiosity rather than passive video.', status: 'Shipped', figure: '20 min sessions', org: "BYJU'S" },
  { group: 'learning', title: 'US syllabus product', line: 'Led the 0-to-1 design with simulations and games in each module.', status: 'Pilot', figure: '50-student pilot', org: "BYJU'S" },
];

/** Statuses counted as live for the status filter. */
export const liveStatuses = ['Live', 'In daily use', 'Shipped', 'Running'];

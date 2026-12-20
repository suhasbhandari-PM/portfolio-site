# Growth Harness: Target Architecture

Status: proposed design. See `CURRENT-STATE.md` for what exists today.

## Diagram

```mermaid
flowchart TB
  subgraph S[1. Sources]
    QT[Quintype CMS<br/>stories, authors, sections, publish events]
    GA4[GA4<br/>events, users, realtime]
    GSC[Search Console<br/>queries, clicks, impressions]
    GAM[Google Ad Manager<br/>impressions, revenue, fill]
    ATRP[AccessType + Razorpay<br/>subscribers, plans, payments]
    ARC[Story archive + embeddings<br/>Also Read data API]
  end

  subgraph W[2. Warehouse: BigQuery]
    RAW[Raw tables<br/>GA4 streaming export, GSC bulk export,<br/>GAM reports, CMS and payment syncs]
    ID[Identity layer<br/>reader id to subscriber id to device]
  end

  subgraph SEM[3. Semantic layer]
    DEF[One definition per metric<br/>traffic, engaged reader, subscriber state,<br/>ad revenue per reader, story value]
  end

  subgraph OBJ[4. Objectives and guardrails]
    O1[One objective per harness<br/>e.g. grow premium subscriptions]
    G1[Guardrails from other teams<br/>ad revenue per reader, search traffic,<br/>breaking news stays free, contact limits]
  end

  subgraph H[5. Harness loop]
    OBS[Observe: signals and drop-offs]
    ACT[Propose an action]
    STEER[Human approval queue]
    MEAS[Measure against a holdout]
    LRN[Learn: keep, change or roll back]
  end

  subgraph C[6. Action channels]
    SITE[On-site: paywall, meter, offers,<br/>modules via A/B tests]
    FE[Front-end change proposals<br/>as reviewed pull requests]
    PN[Web and app push]
    EM[Email]
    WA[WhatsApp]
    ED[Editorial suggestions in the CMS]
  end

  S --> RAW --> ID --> DEF --> O1
  G1 --> O1
  O1 --> OBS --> ACT --> STEER --> C
  C --> MEAS --> LRN --> OBS
  RAW --> MEAS
  STEER -. audit log .-> AUD[(Decisions and outcomes log)]
```

## Layer by layer

### 1. Sources

| Source | What it gives | How to pull (to confirm) |
|---|---|---|
| Quintype (QT) | Stories, authors, sections, tags, publish and update times, premium flag | QT APIs and webhooks; the existing archive sync |
| GA4 | Page views, events, users, engagement, login wall and ePaper funnel events, realtime | GA4 BigQuery export (daily plus streaming); Realtime API for live boards |
| Search Console | Queries, clicks, impressions, position per page | Search Console bulk data export to BigQuery |
| Google Ad Manager (GAM) | Impressions, revenue, fill, viewability by page and ad unit | GAM reporting API on a schedule, or Data Transfer files if the account supports it |
| AccessType + Razorpay (AT/RP) | Subscribers, plans, renewals, payments, failures | AT and Razorpay APIs (sync and matching already built) |
| Story archive | Embeddings, similar stories, topic groups | Existing Also Read data API |
| CMS workflow activity | Publish, republish and correction events per desk and story, with traffic | Editorial Productivity reporting service (running) |
| CMS extension events | Suggestion shown, accepted, edited or rejected; time per step; read by desk, not person | To build in the live CMS extension |
| Paid marketing platforms | Ad spend, campaigns, audiences, conversions | Platform APIs or exports, joined to GA4 by campaign tags (platforms to confirm) |
| Messaging engagement | Push, email and WhatsApp delivery, opens, clicks, opt-outs | From each messaging provider once chosen |

Check before building: the GA4 standard daily export has an event cap per day, which DH and PV may exceed. Streaming export avoids the cap but costs extra per GB. GAM Data Transfer depends on the account tier.

### 2. Warehouse (BigQuery)

- Raw tables land as they come, with no transformation, so any metric can be rebuilt later.
- **Identity layer (the hard part).** Link an anonymous GA4 reader, a logged-in SSO user, an AccessType subscriber and a Razorpay payment. Without this, nothing can be measured per reader across traffic, ads and subscriptions.
- Realtime: GA4 streaming export for intraday signals. The existing 5-minute realtime boards keep working off the Realtime API.

### 3. Semantic layer

One agreed definition for each business word, used by every dashboard, model and agent. These definitions are drafts to agree with the teams:

- **Traffic:** users and page views by source (Search, Discover, social, direct, internal), story vs non-story.
- **Engaged reader:** to define with editorial, for example by return visits or engagement time.
- **Subscriber state:** anonymous, registered, trial, active, lapsing (renewal due), lapsed, with plan and tenure.
- **Ad revenue per reader:** GAM revenue joined to sessions.
- **Story value:** traffic, ad revenue, subscription starts and search demand per story.

Every number an agent uses or shows is computed from these definitions and checked against the query result, as data chat already does.

### 4. Objectives and guardrails

One objective per harness. Other teams' goals become guardrails, not competing objectives.

Example (subscriptions harness):
- Objective: more premium subscriptions per week.
- Guardrails: ad revenue per reader must not fall more than an agreed amount; search and Discover traffic must not drop; editorial picks what stays free (breaking news, public-interest stories); contact limits per reader per week.

Goals on the diagram (`index.html`), each one harness:
- **Search reach:** Search and Discover clicks.
- **Subscription revenue:** price, plan mix, renewals, upgrades. Guardrail: the subscriber base must not shrink.
- **Quality sign-ups:** registrations from readers with a high propensity to subscribe (a propensity model scores readers; paid audiences target lookalikes). Guardrail: cost per quality sign-up.
- **Ad yield:** ad revenue per thousand sessions.

Shared guardrail for every harness: **reader experience**. Page speed (Core Web Vitals), engagement time, return visits, prompt and popup frequency per reader, and opt-out and unsubscribe rates must hold. UI and UX work is an action channel and this guardrail, not a goal of its own.

Second shared guardrail where editors are involved: **editor workload**. Suggestions stay within desk capacity and draft-to-publish time must not worsen. A workflow-bottleneck signal (to build) finds where work gets stuck, so the harness can propose the next automation.

Steer works at policy level: each owning team approves the policy and boundaries once, then sees only exceptions and experiment reviews. Editorial content is the exception: editors still approve every draft.

Competitive research (competitor sections today; prices, offers and sign-up incentives to add) is a source, not a goal.

Other harnesses can run later with their own objective: an editorial reach harness, an ad yield harness, a win-back harness. The guardrails keep them from working against each other.

### 5. Harness loop

1. **Observe:** drop-offs and signals, such as search readers leaving at the paywall, a subscriber's renewal due with falling visits, or a story about to trend.
2. **Propose:** an action with its reason, expected effect, target group and holdout group.
3. **Steer:** a person approves, edits or rejects it in a queue owned by the right team (subscriptions, ad ops or editorial). Nothing reaches readers or the live site without approval.
4. **Measure:** the result against the holdout, on the objective and on every guardrail.
5. **Learn:** keep, change or roll back. Every decision and result is logged.

### 6. Action channels

- **On-site:** paywall and meter rules, offers, login wall prompts, homepage and article modules, run as A/B tests.
- **Targeted prompts:** popups, slide-ins and banners by segment, driven by an engaged reader score: subscribe offers for engaged non-subscribers, upgrades (yearly plan, ePaper bundle) for subscribers.
- **Front-end changes:** the agent reads the front-end code and proposes a change as a pull request. Developers review it and it ships behind a test. The agent never deploys.
- **Push, email, WhatsApp:** triggered messages to a reader segment after approval. WhatsApp business-initiated messages need opt-in and approved templates.
- **Editorial:** suggestions inside the CMS extension, where editors already work.

## Trust, consent and cost

- Consent: message only readers who opted in; honour unsubscribes in every channel; follow India's DPDP Act rules on personal data.
- Data access: reader-level data stays in our cloud; only the fields an agent needs go to a model provider (the same open question data chat has today).
- Contact limits per reader across all channels, so harnesses don't spam the same person.
- Cost: track cost per call and per action, with budget limits and fallback to plain rules when a model fails.
- Audit: every proposal, approval, action and result is stored.

## Build order (proposed)

1. BigQuery with GA4, GSC and AT/RP data; the identity join; the first semantic definitions.
2. One harness: subscriptions, on-site actions only, with an approval queue and holdouts.
3. Add email and push, then WhatsApp, with consent and contact limits.
4. Add GAM data and the ad revenue guardrail.
5. Add front-end change proposals as pull requests.
6. Add more harnesses (editorial reach, ad yield, win-back).

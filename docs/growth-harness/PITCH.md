# Pitch: 2 to 3 Minutes

For the AlphaSygnal interview (forward-deployed, customer-facing role). Use their words: objective, harness, guardrails, holdout. Frame it as "how I'd apply your model to my own business," not as a product.

## Script

**The problem (20 s).**
At Deccan Herald and Prajavani I have three teams with three goals: editorial wants reach, subscriptions want paid readers, ad ops wants yield. They pull against each other. A paywall lifts subscriptions but cuts ad impressions and search reach.

**What I already have (40 s).**
I've already built a lot of the foundation. Our story archive syncs from the CMS every 15 minutes. GA4 runs realtime boards the newsroom uses daily, and Search Console feeds our analysis. A data API serves story data and embeddings to other tools. AccessType and Razorpay subscriptions are synced and matched. And our AI already works the way your model does: editors approve every suggestion inside the CMS, and nothing auto-publishes.

**The harness (60 s).**
Next I'd move everything into BigQuery and add Ad Manager. Then I'd solve identity, so one reader links to their subscription and the ad revenue they bring. On top of that, one semantic layer, agreed with all three teams: what traffic, an engaged reader and ad revenue per reader mean.
Then one objective per harness. For subscriptions: grow premium subscriptions, with guardrails from the other teams. Ad revenue per reader can't fall more than an agreed amount, search traffic can't drop, and breaking news stays free.
The loop: it observes, for example, that search readers on premium stories leave at the paywall. It proposes letting them read one premium story free, with a holdout group. The subscriptions team approves. It measures subscriptions and ad revenue against the holdout, then keeps the change or rolls it back. The same loop can trigger push, email or WhatsApp to readers who opted in, always after approval. It can also propose front-end changes as pull requests that developers review.

**The link to your clients (20 s).**
Swap the newsroom for a lender. The CMS becomes the loan system, GA4 becomes the app, subscriptions become top-ups, and ad revenue becomes interest income. Same competing goals, same harness.

**The question back (10 s).**
Is this how you'd think about it, or would Sage approach it differently?

## If asked

- **What's hardest?** Identity and agreeing definitions across teams. The model is the easy part.
- **Why not let the agent act directly?** Trust is earned. Approval first, then automate the low-risk actions once the holdout results are stable.
- **What's built vs proposed?** Be exact: sources, AI with approval, evaluation and A/B testing exist. BigQuery, GAM, the identity join, the objective loop and reader messaging are the plan.

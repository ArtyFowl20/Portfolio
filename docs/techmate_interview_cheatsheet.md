# TechMate Technologies — AI Engineer Interview Cheat Sheet

## 1. Company Snapshot (memorize this)

- **Name:** TechmateTech LLC (techmatetech.com)
- **Founded:** 2017 · **HQ:** Austin, Texas (701 Brazos St) · **Secondary:** Calgary, Canada · **Engineering:** Lahore, Pakistan
- **Size:** 51–200 employees (~38 on LinkedIn), 18k+ LinkedIn followers
- **Type:** IT services / consulting agency — they build for clients, not a product company
- **Tagline:** "AI-driven software development, automation, and intelligent systems"
- **Track record:** 39+ projects, 53+ clients, $7M earnings, 5/10 projects remote

### What they actually sell
1. **AI** — chatbots, automation, predictive analytics, smart analytics, intelligent threat detection
2. **Web dev** (responsive sites)
3. **Mobile dev** (ML-enhanced apps)
4. **ERP** (AI-powered process streamlining)
5. **CRM** systems
6. **AWS** cloud
7. **Digital marketing** (ML-enhanced SEO, automated content)
8. **E-commerce**
9. **Recruitment Process Outsourcing (RPO)**

### Industries they serve
Healthcare · Finance · Logistics · E-commerce · Real estate · Enterprise

### Notable clients (drop one if asked "what do you know about us")
Earth Birder, Chefpost, Relevic, Birth by Us, Guard Metrics, Building-Bridges, Gamers-X TV

### Open roles on careers page (Lahore)
SEO Specialist, Content Writer, MERN Stack Developer, PHP/Laravel Developer, Angular-Ionic Developer. **No public AI Engineer listing** — so this is likely a new/strategic hire. Treat that as a positive: they want you to help shape the AI practice.

---

## 2. Your Story in One Paragraph (rehearse)

> "I'm a Generative AI Engineer at Big Immersive, where I was promoted from intern to full-time in four months. I lead agentic AI and backend across three production products — an AI sales coach with a streaming tool-use agent on Anthropic's Messages API, a 5-model consensus contract analyzer for UAE law with a deterministic risk-scoring engine, and a multi-tenant Web3 SaaS with 5-method blockchain auth. I'm comfortable across the full stack — FastAPI, Next.js, SSE streaming — and most of my work is about making LLMs reliable in production: deduping, evaluation, retries, cost control."

---

## 3. Resume-to-TechMate Mapping (your strongest sales angles)

| TechMate need | Your matching evidence |
|---|---|
| **Chatbots / agents** | Built production `AgenticLoop` in TS on `@anthropic-ai/sdk` with tool registry, done-guard, SSE streaming |
| **Automation / workflow** | `MetadataDetectionService` (11-language regex + 12-category classification + LLM enhancement + Playwright scraping) |
| **Predictive analytics** | LoRA fine-tuning (LLaMA-3, Mistral-7B), ROUGE/BLEU/BERTScore eval, LLM-as-Judge |
| **CRM / personalization** | withcontrol AI sales coach — agentic strategy generation per meeting |
| **ERP / business logic** | Deterministic Risk Scoring Engine (replaces LLM judgment with deterministic scoring) — directly relevant to enterprise reliability |
| **Multi-tenant SaaS** | Inflectiv platform-scoped composite unique constraints, per-platform feature flags, Stripe billing |
| **AWS / DevOps** | Docker, Railway, Vercel, GitHub Actions (mention AWS interest if asked — be honest you've used Railway/Vercel) |
| **Healthcare/finance/legal verticals** | graysen = legal (UAE contract law) — directly proves vertical AI experience |
| **Cost / performance** | Research-cache layer (SHA-256 hash) dropped agent loop from 10 → 3 LLM iterations |

---

## 4. Hero Stories (STAR format — pick the best one for each question)

### Story A — "Tell me about a hard bug you fixed"
- **Situation:** Multi-model timeout in graysen contract analyzer across 5 LLMs via OpenRouter
- **Task:** Cancelled requests were ghost-running, JSON-failing, triggering retries
- **Action:** Replaced `Promise.race` with `AbortController` threaded through OpenRouter so cancelled requests actually died
- **Result:** Eliminated ghost retries, stabilized multi-model consensus pipeline
- **Why it lands:** Shows you understand JS event loop, async cancellation, and root-cause debugging

### Story B — "Production agent design"
- Built `AgenticLoop` with: tool registry, immutable conversation state, **done-guard tool that rejects premature termination**, exponential backoff with **typed retry classification**, SSE event streaming
- Migrated entire pipeline from OpenAI SDK → Anthropic Messages API via OpenRouter
- Rewrote streaming parser for `content_block_delta` events
- Restructured state for top-level `system` and `tool_result` blocks

### Story C — "Reliability over cleverness"
- Designed Deterministic Risk Scoring Engine for graysen
- **Pure scoring module replaced LLM judgment** — consensus-gated severity merging across 5 LLMs (Qwen, DeepSeek, Kimi K2, GPT-OSS-120B, Claude Sonnet 4)
- Used Dice-coefficient text similarity for cross-category dedupe
- **Lesson:** "LLMs are great at extraction, bad at consistent judgment — push judgment to deterministic code"

### Story D — "Cost / latency optimization"
- Research-cache layer (SHA-256 input hash on Prisma) skips Tavily + Perplexity + Grok web research on repeat meetings
- Dropped agent loop **10 → 3 LLM iterations**
- For chat TTFT preservation: Perplexity Sonar tier-2 fallback **behind a regex fast-path**, gated at ≥0.8 confidence

### Story E — "Cross-stack ownership"
- Stripe billing end-to-end: checkout, customer portal, webhooks, per-platform feature flags, referral rewards, daily login-streak auto-claim, 8 React Query hooks
- Shows you can own a feature top-to-bottom, not just call the LLM API

---

## 5. Likely Technical Questions (and one-line answers)

**Q: How would you build a chatbot for a healthcare client?**
> RAG over their internal docs (Qdrant), guardrails on PII via regex pre-filter + LLM moderation, deterministic citation linking back to source chunks, eval set with LLM-as-Judge for hallucination + groundedness scoring before each prompt change.

**Q: RAG vs fine-tuning?**
> RAG for facts that change or need citations; fine-tuning (LoRA/PEFT) for **style, format, or domain language** the model can't follow via prompting. I've done both — LoRA on LLaMA-3/Mistral-7B for arXiv summarization, RAG with Qdrant for production lookup.

**Q: How do you evaluate an LLM system?**
> Three layers: (1) deterministic regression tests on extraction/format, (2) LLM-as-Judge for fluency/factuality/coverage with rubric (I've used Together.ai LLaMA-4 + DeepSeek V3), (3) human spot-checks on a labeled golden set. Eval runs in CI before any prompt change.

**Q: When would you NOT use an LLM?**
> Anything deterministic — scoring, ranking with explicit weights, validation, classification with clear rules. I literally built the Deterministic Risk Scoring Engine to *replace* LLM judgment in graysen because LLMs gave inconsistent severities across runs.

**Q: How do you pick a model?**
> Start with Claude Sonnet for tool-use + reasoning, GPT-4o for structured outputs, Gemini Flash for cheap high-volume. For multi-step agents I default to Claude. For consensus tasks I deliberately pick **diverse model families** (Qwen + DeepSeek + Kimi + GPT + Claude) so errors aren't correlated.

**Q: How do you handle hallucinations in production?**
> Confidence gating (≥0.8 threshold), whitelist validation on outputs, schema-enforced JSON, citations required for factual claims, and an LLM-as-Judge eval gate in CI. For high-stakes decisions, push the actual judgment to deterministic code.

**Q: Streaming — why and how?**
> SSE for one-way LLM streams (simpler than WebSockets, auto-reconnect, works through proxies). I parse `content_block_delta` events from Anthropic and forward token deltas + tool-call events to the client. Improves perceived latency dramatically for agent loops.

**Q: Multi-tenancy?**
> Platform-scoped composite unique constraints at the DB level (Alembic migrations), per-platform feature flags, row-level scoping on every query, separate API keys per tenant for downstream LLM cost attribution.

**Q: AWS experience?** (be honest)
> "Most of my deploys have been Railway and Vercel for speed, but I'm comfortable with Docker and CI/CD via GitHub Actions, and I'd ramp up on AWS quickly — Bedrock, Lambda, and SageMaker are well-documented and the patterns translate."

---

## 6. Agency-Specific Questions (TechMate is a services company, not a product co)

Expect these — and your answers should show you can context-switch across clients:

- **"How would you scope an AI project for a client who doesn't know what they want?"**
  > Start with use-case discovery → define a measurable success metric → ship a smallest-possible POC with hardcoded inputs → iterate. Most clients don't need AGI, they need one workflow automated reliably.

- **"How do you handle a client who wants ChatGPT-level results on a $5k budget?"**
  > Manage scope: pick one workflow, use a smaller model + RAG instead of fine-tuning, build evals so the client can see quality objectively. Set expectations early on what's possible.

- **"How do you stay current with the LLM space?"**
  > Anthropic + OpenAI release notes, OpenRouter leaderboards for new models, hands-on — I migrated our pipeline from OpenAI to Anthropic when streaming + tool-use matured.

---

## 7. Smart Questions to Ask Them (pick 3)

1. "I noticed there's no public AI Engineer listing — is this a new function you're building out, or expanding an existing AI team?"
2. "What does your current AI delivery stack look like — are you mostly OpenAI, or model-agnostic via something like Bedrock or OpenRouter?"
3. "Across healthcare, finance, logistics — which vertical is driving the most AI demand right now?"
4. "How do you handle eval and quality assurance for client-delivered AI systems? Is there a standard process or per-client?"
5. "What does the first 90 days look like for this role — would I be on one client engagement or rotating?"
6. "How does the team split work between the Austin and Lahore offices?"
7. "What's the biggest AI project on the roadmap for the next 6 months?"

---

## 8. Red Flags / Gotchas to Watch For

- **Agency culture warning:** Services firms can mean long hours, multiple concurrent clients, scope creep. Ask about WLB and project allocation.
- **AI maturity:** Their public marketing is buzzwordy ("AI-powered everything") — gently probe what's actually deployed vs. aspirational.
- **No public AI team visible:** Could mean you'd be the most senior AI person on day one. Confirm you'll have peer review / mentorship, or be ready to embrace ownership.
- **Salary anchor (Lahore market 2026):** Mid-level AI Engineer in Pakistan is roughly PKR 250k–500k/month depending on company. Senior/lead can be PKR 500k–1M+. You have ~10 months full-time + a strong portfolio — anchor confidently.

---

## 9. Things NOT to Lead With

- **Web3 / blockchain stuff** — TechMate has zero crypto signal. Mention it only if asked, and frame as "complex auth and cryptographic systems experience."
- **SceneFake research** — interesting but academic. Save for "passion projects" question.
- **BrandAudit** — only mention if marketing/branding comes up.

---

## 10. The 30-Second Closer

> "What excites me about this role is that TechMate works across healthcare, finance, and logistics — those are exactly the verticals where reliability matters more than novelty, which is what I've spent the last year solving: deterministic scoring, multi-model consensus, eval gates, cost control. I'd love to bring that production rigor to your client work."

---

## Sources
- [TechmateTech homepage](https://techmatetech.com/)
- [TechmateTech LinkedIn](https://www.linkedin.com/company/techmatetech)
- [TechmateTech careers](https://techmatetech.com/careers/)
- [Crunchbase profile](https://www.crunchbase.com/organization/techmate-technologies)
- [DesignRush AI Companies in Pakistan](https://www.designrush.com/agency/ai-companies/pk)

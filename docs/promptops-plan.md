# PromptOps — 3-Week Implementation Plan

An eval-driven prompt-optimization harness that takes a prompt + dataset, iteratively improves the prompt via an outer LLM loop, and tracks every run with Langfuse + cost telemetry.

**Goal:** Build a portfolio-grade demo project in 3 weeks that adds Langfuse, eval frameworks, and cost-optimization storytelling to your AI-engineer resume.

---

## Core design decisions

**Stack:** Next.js 15 (App Router, TypeScript) full-stack — single deployable, single language, plays nicely with Vercel's free tier. Skip the FastAPI split because the optimizer loop is just "call LLM → score → store" — Python buys you nothing here and costs you a second deployment.

**No auth.** It's a portfolio demo. Single-user mode. Saves ~3 days. Add Clerk later if anyone actually uses it.

**One hero case study.** Pick one public, recognizable classification dataset and use it for *the* before/after demo.
- **Recommended: Financial PhraseBank** — 3-class sentiment on financial sentences, ~4.8k labeled examples, free on HuggingFace. Finance is hard for LLMs and the lift is dramatic.
- **Backup: AG News** — 4-class news topic, very well-known, easier baseline if FPB doesn't yield a lift.

---

## Tech stack (all free, all sustainable)

| Layer | Choice | Free tier reality |
|---|---|---|
| Frontend + API | Next.js 15 + TypeScript | Forever free, Vercel-native |
| UI | Tailwind + shadcn/ui + Recharts | OSS |
| Database | **Supabase** (Postgres) | 500 MB, 2 free projects, doesn't pause |
| ORM | Drizzle | OSS, lightweight |
| Tracing | **Langfuse Cloud** | 50k observations/month free — long-term sustainable |
| Eval runner | **promptfoo** (programmatic API) | OSS, runs in-process |
| LLM #1 (target/cheap) | **Gemini 2.0 Flash** via Google AI Studio | 1,500 req/day free, generous and stable |
| LLM #2 (optimizer/judge) | **Groq** (Llama 3.3 70B or Kimi K2) | 30 RPM free, very fast |
| LLM #3 (optional comparison) | **OpenRouter** free tier (DeepSeek-V3 free) | Free models available |
| Hosting | **Vercel Hobby** | Free, Next.js-native |
| Repo + CI | GitHub + GitHub Actions | Free for public repos |

**Why Gemini + Groq specifically:** Both are *actually* free (not "$5 trial credits") and have stayed free for 18+ months. They're also fast enough that running 100-row evals doesn't make you wait 10 minutes.

---

## Repo structure

```
promptops/
├── app/
│   ├── (dashboard)/page.tsx        # Overview + recent runs
│   ├── prompts/[id]/page.tsx       # Single prompt + version timeline
│   ├── datasets/page.tsx           # Dataset CRUD
│   ├── runs/[id]/page.tsx          # Single eval run detail
│   └── api/
│       ├── prompts/route.ts
│       ├── datasets/route.ts
│       ├── eval/route.ts           # POST → run eval
│       └── optimize/route.ts       # POST → run outer optimizer loop
├── lib/
│   ├── db/schema.ts                # Drizzle schema
│   ├── llm/gemini.ts
│   ├── llm/groq.ts
│   ├── eval/runner.ts              # promptfoo-style scorers
│   ├── optimizer/loop.ts           # the meta-prompt outer loop
│   └── langfuse.ts                 # tracing wrapper
├── data/
│   └── financial_phrasebank.json   # 200-row subset (don't ship 4.8k)
└── README.md
```

---

## Database schema (Drizzle)

```ts
prompts        (id, name, task, created_at)
prompt_versions(id, prompt_id, parent_version_id, template, created_at, source) // source: 'manual' | 'optimizer'
datasets       (id, name, task_type, schema_json)
dataset_rows   (id, dataset_id, input_json, expected_output)
runs           (id, prompt_version_id, dataset_id, model, status, started_at, finished_at, summary_json)
run_results    (id, run_id, dataset_row_id, output, score, latency_ms, input_tokens, output_tokens, cost_usd, langfuse_trace_id)
```

`summary_json` holds aggregates (accuracy, mean cost, p50/p95 latency) so the dashboard reads one row per version.

---

## Week 1 — Foundation + one working eval end-to-end

**Goal by Friday:** you can paste a prompt, click **Run**, and see accuracy + cost + a Langfuse trace link.

### Day 1 — Project bootstrap
- `npx create-next-app@latest promptops --ts --tailwind --app`
- Add: `drizzle-orm`, `postgres`, `@supabase/supabase-js`, `langfuse`, `@google/generative-ai`, `groq-sdk`, `zod`, `recharts`, `shadcn-ui` init
- Create Supabase project → grab Postgres URL → Drizzle config
- Sign up Langfuse Cloud → get keys → wire `lib/langfuse.ts` wrapper

### Day 2 — Schema + seed
- Write Drizzle schema, run first migration
- Download FPB → script that converts to `data/financial_phrasebank.json` with 200 stratified rows
- Seed script: insert FPB as one dataset, insert one starter prompt (`"Classify the sentiment as positive, negative, or neutral: {{sentence}}"`)

### Day 3 — LLM wrappers
- `lib/llm/gemini.ts` and `lib/llm/groq.ts` — both expose the same `generate(prompt, opts) → {text, inputTokens, outputTokens, latencyMs, costUsd}` shape
- Hardcode pricing tables (Gemini Flash and Groq Llama 3.3 — both effectively $0 but track tokens for the cost narrative)
- Wrap every call with Langfuse `observe()` so you get a trace per generation

### Day 4 — Eval runner
- `lib/eval/runner.ts`: takes (promptVersion, dataset, model) → loops rows, calls LLM, parses output, scores against expected, returns summary
- For FPB: scorer is exact-match on the sentiment label after normalizing (lowercase, strip punctuation)
- Persist `runs` + `run_results` rows; attach `langfuse_trace_id`

### Day 5 — Minimal API + UI
- `POST /api/eval` → kicks off a run synchronously (200 rows × ~500ms = 100s, acceptable for now; async-ify in week 3)
- One page: dropdown of prompts, dropdown of datasets, dropdown of models, **Run** button, results table

### Day 6–7 — Tidy + buffer
- Loading states, error toasts, basic styling
- Verify Langfuse traces look correct (one trace per row, parent run trace ties them together)
- Commit, push, take screenshots

**Week 1 deliverable:** Click button → 200-row eval finishes → see 71% accuracy + $0.00 cost + clickable Langfuse traces.

---

## Week 2 — The Optimizer

**Goal by Friday:** click **Optimize** on a prompt, the system generates 3 variants, evals each, picks the winner, repeats 3 rounds, and shows you the lineage.

### Day 8 — Meta-prompt design
- `lib/optimizer/loop.ts`: given (currentPrompt, recentFailures, taskDescription), call Groq's strongest model (Llama 3.3 70B) with a meta-prompt that returns N JSON variants
- Meta-prompt template (write it carefully — this is where craft shows):
  > *"You are a prompt engineer. Here is a prompt for `{task}`. It got these examples wrong: `{failures}`. Propose 3 distinct variants that target different failure modes. Return JSON array of {rationale, prompt}."*
- Validate output with Zod, retry on parse fail

### Day 9 — Outer loop
- For each iteration: run eval on current best → sample 5 worst-scoring rows as "failures" → ask optimizer for variants → eval each variant → pick highest accuracy → store as new `prompt_version` with `parent_version_id` and `source='optimizer'`
- Cap at N iterations (default 3) and early-stop on no improvement

### Day 10 — Cost & token tracking on every iteration
- Aggregate input/output tokens × pricing → `cost_usd` per run
- Sum across all iterations → total optimization cost (this is the "I optimized it for $0.40" headline)

### Day 11 — Optimizer API + trigger UI
- `POST /api/optimize` body `{promptId, datasetId, model, maxIterations}`
- Stream progress back via SSE (you already do SSE at work — easy win)
- Button on prompt page: **Optimize** → live-updating progress list

### Day 12 — Version timeline UI
- On `prompts/[id]` page: vertical timeline showing every version, score, cost, parent edge
- Diff view (use `diff` package) showing what changed between v(n) and v(n+1)

### Day 13–14 — Buffer + polish
- Run optimizer end-to-end on FPB. Tune the meta-prompt until you see a real lift (target: 70% → 85%+ in 3 iterations)
- Capture screenshots of the lift for the README

**Week 2 deliverable:** "Optimize this prompt against this dataset" → 3 iterations → final accuracy 85%+, total cost printed, full lineage visible.

---

## Week 3 — Dashboard, polish, deploy

### Day 15 — Dashboard charts
- Recharts line chart: accuracy vs iteration, per prompt
- Bar chart: cost-per-1000-rows by model
- Top-of-page stat cards: total runs, total tokens, total cost, best lift this week

### Day 16 — Run history + filters
- Table of all runs with filters (prompt, model, dataset, date)
- Clicking a run opens detail page with row-level results + Langfuse trace deep-link

### Day 17 — Async runs (the one thing you defer no longer)
- 200-row sync runs are fine; longer ones aren't
- Move `/api/eval` and `/api/optimize` to fire-and-forget: write `runs` row with `status='pending'`, kick off processing via Vercel's `waitUntil()` or an inline async (Vercel Hobby has 60s function timeout — chunk if needed)
- UI polls every 2s

### Day 18 — CSV export + share links
- "Export run results" → CSV download
- Each prompt version has a public read-only URL — handy for sharing in interviews

### Day 19 — Deploy to Vercel
- `vercel link` → set env vars (Supabase, Langfuse, Gemini, Groq) → push
- Test full flow on production
- Set up GitHub Actions: lint + typecheck on PR

### Day 20 — README + demo materials
- README: hero GIF, "What it does in 30 seconds," tech stack, the **case study** (FPB: 71% → 87% in 3 iterations, $0.42 total, Langfuse trace screenshot)
- Add the case study as a `/case-studies/financial-phrasebank` page in the app itself — interviewers love clickable proof
- Screenshot: the Langfuse trace tree showing nested optimizer → variants → row evals (this is the Langfuse-skill receipt)

### Day 21 — Demo video + LinkedIn post
- 90-second Loom: paste prompt → click Optimize → watch live → see lift
- Post to LinkedIn with the case-study numbers — this is what hiring managers actually click on

---

## Risks & how to dodge them

1. **Vercel 60s function timeout.** Mitigation: chunk evals into batches of 50 rows, kick off next batch from the previous one's completion handler. Don't bother with a queue — overkill for 200-row demos.
2. **Gemini free-tier RPM (15 req/min on Flash).** Add a token-bucket limiter in `lib/llm/gemini.ts`. 200 rows at 15 RPM = ~13 minutes, which is too slow. Fix: use Groq (300 RPM-ish) for the eval calls and Gemini only for the optimizer's meta-prompt where you need quality.
3. **The optimizer doesn't actually improve the prompt.** This is the single biggest project risk. Spend Day 13 tuning the meta-prompt against FPB until you reliably see a lift; if you can't, fall back to a different dataset (AG News is easier).
4. **Scope creep.** No auth, no multi-tenancy, no team features, no model fine-tuning, no RAG. Ruthlessly defer.

---

## Resume bullet you earn

> *Built **PromptOps**, an eval-driven prompt optimizer (Next.js + Langfuse + promptfoo) that iteratively improves prompts via a meta-LLM outer loop with full tracing. Lifted Financial PhraseBank sentiment classification from 71% → 87% over 3 iterations at a total optimization cost of $0.42 across 600 LLM calls.*

That's a credible, specific, *evaluable* claim — the kind a hiring manager will quote back to you in the interview.

---

## Free-tier sign-up checklist (do these on Day 1)

- [ ] [Supabase](https://supabase.com) — new project, copy Postgres connection string
- [ ] [Langfuse Cloud](https://cloud.langfuse.com) — new project, copy public + secret keys
- [ ] [Google AI Studio](https://aistudio.google.com/apikey) — generate Gemini API key
- [ ] [Groq Console](https://console.groq.com/keys) — generate API key
- [ ] [Vercel](https://vercel.com) — link GitHub
- [ ] [OpenRouter](https://openrouter.ai) *(optional)* — for free DeepSeek/Llama variants

All free, all stable. No credit card required for any of the above.

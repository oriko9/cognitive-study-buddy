# Cognitive Study Buddy

A web app that turns a student's own course material into evidence about what
they have not yet understood: select a deck → extracted topics → one open
question → a graded verdict with its reason shown.

This is a course deliverable (LLM-Augmented Software Practice, HIT — Mikael
Gorsky) and an exercise in **cognified software**: the LLM is a runtime
reasoning component, not a substitute for deterministic code or for tests. See
[`specs/framing.md`](specs/framing.md) for the full problem statement,
Definition of Done, and out-of-scope list, and [`CLAUDE.md`](CLAUDE.md) for the
operating rules the codebase follows.

## How it works

1. The student selects a PDF (≤ 30 pages, ≤ 10 MB). Text is extracted **in the
   browser** — nothing is uploaded or persisted anywhere.
2. The extracted text is sent to the model once, which returns 5–15 topics
   (each with a title and a source page) plus one open-ended question
   targeting one topic.
3. The student answers. The answer, question, and topic id are sent to the
   model a second time, which returns a score (0–1) and a one-sentence
   justification.

There is no database, no backend, and no user accounts. Nothing survives a
page reload — the selected deck, the extracted text, the question, and the
verdict live only in the open tab.

## Stack

- React + Vite + TypeScript (`strict: true`) · Tailwind
- Google Gemini (`models/gemini-3.1-flash-lite`), reached through a single
  server-side adapter
- Vercel for hosting and for the `api/` serverless functions that hold the
  provider key

## Getting started

```bash
npm install
```

Create `.env.local` (gitignored) and set the variable `GEMINI_API_KEY` in it
to your own server-side key — **never** prefix it with `VITE_`, since Vite
inlines every `VITE_`-prefixed variable into the client bundle and would
publish the key.

```bash
npm run dev            # app only, no api/ functions
```

The `api/` serverless functions need the Vercel CLI to run locally
(`vercel dev`), which is not yet part of this setup.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run test` | Vitest |
| `npm run verify` | typecheck && lint && test — **the merge gate** |
| `npm run check:secrets` | Builds, then fails if a provider key reached `dist/` or any tracked file |
| `npm run check:pins` | Fails if a moving model alias (`-latest`) reached any source file |

`npm run verify` is the only signal that counts — a running dev server or a
passing eyeball check is not a substitute.

## Architecture notes

- `src/lib/` — pure logic, no React, no I/O (extraction, scoring, validation).
- `src/components/` / `src/hooks/` — presentation and data access.
- `api/` — Vercel serverless functions. **Every model call lives here and
  nowhere else** — never in the browser, never in a hook.
- `api/_lib/call-model.ts` — the single adapter all provider traffic goes
  through, so the provider can be swapped in one file and the per-cycle call
  budget can't be bypassed by a second code path.

Every model response is schema-validated by deterministic code before use.
Malformed output gets exactly one retry, then fails visibly — the app never
renders invented content on a failed call.

## Project docs

- [`specs/framing.md`](specs/framing.md) — problem statement, stakeholders,
  Definition of Done, out-of-scope list
- [`specs/specification.md`](specs/specification.md) — architecture and
  contracts
- [`specs/spiral-log.md`](specs/spiral-log.md) — the turn-by-turn record of
  what was built, observed, and changed
- [`specs/lessons-learned.md`](specs/lessons-learned.md) — rules earned from
  mistakes made along the way

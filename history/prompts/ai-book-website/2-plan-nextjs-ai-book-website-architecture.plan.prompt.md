---
id: 2
title: Plan Next.js 15 AI Book Website Architecture
stage: plan
date: 2025-12-15
surface: agent
model: Claude Sonnet 4.5
feature: ai-book-website
branch: 001-ai-book-website
user: tech
command: /sp.plan
labels: [planning, architecture, nextjs, mdx]
links:
  spec: specs/001-ai-book-website/spec.md
  plan: specs/001-ai-book-website/plan.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-ai-book-website/plan.md
  - specs/001-ai-book-website/research.md
  - specs/001-ai-book-website/data-model.md
  - specs/001-ai-book-website/quickstart.md
  - specs/001-ai-book-website/contracts/api-contracts.md
tests:
  - Implementation plan created
  - Research document completed
  - Data model defined
  - Quickstart guide written
  - API contracts specified
---

## Prompt

Create full Next.js 15 (App Router) + Tailwind + MDX architecture.

Phases:

    Project setup + Tailwind + shadcn
    Layout + Navigation + Theme provider
    Home page (Hero + Chapter cards)
    Book page (MDX loader + progress bar + TOC)
    About + Contact pages
    Content (5 chapters in MDX)
    Polish + deploy

Important decisions:

    MDX vs plain React → MDX (easy content updates)
    App Router vs Pages Router → App Router (Next.js 15)
    localStorage vs backend → localStorage (MVP)

## Response snapshot

Completed comprehensive implementation planning for the AI-Native Book Website with:
- Technical context defined (Next.js 15, TypeScript, Tailwind, shadcn/ui, MDX)
- Constitution compliance verified (all requirements marked as planned)
- Detailed project structure with Next.js 15 App Router architecture
- Research document covering all major technical decisions
- Data model with entities for Book, Chapter, Topic, Author, WaitlistEntry
- Quickstart guide with setup instructions
- API contracts for client-side interfaces
- Agent context updated with new technology stack

## Outcome

- ✅ Impact: Complete architecture plan ready for implementation
- 🧪 Tests: All planning artifacts created and validated
- 📁 Files: plan.md, research.md, data-model.md, quickstart.md, contracts/api-contracts.md
- 🔁 Next prompts: Ready for /sp.tasks to generate implementation tasks
- 🧠 Reflection: Plan addresses all constitutional requirements and technical decisions

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): All constitution checks passed
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Generate tasks from plan
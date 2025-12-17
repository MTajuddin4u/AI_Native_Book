# Implementation Plan: AI-Native Book Website

**Branch**: `001-ai-book-website` | **Date**: 2025-12-15 | **Spec**: [specs/001-ai-book-website/spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-ai-book-website/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementation of a premium AI-Native Development book website using Next.js 15 with App Router, Tailwind CSS, and MDX content management. The site will feature 4 main pages (Home, Book, About, Contact) with 5 chapters of content, each containing 2 topics. The architecture follows constitutional requirements including shadcn/ui components, glassmorphism design, and WCAG 2.1 AA accessibility compliance.

## Technical Context

**Language/Version**: TypeScript 5.3+ with JavaScript ES2022 support for Next.js 15
**Primary Dependencies**: Next.js 15 (App Router), React 18, Tailwind CSS 3.4+, shadcn/ui components, MDX 2.0+
**Storage**: Browser localStorage for waitlist data, static file system for MDX content
**Testing**: Jest, React Testing Library, and Playwright for end-to-end testing
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge) with responsive design for mobile and desktop
**Project Type**: Single web application using Next.js App Router architecture
**Performance Goals**: First Contentful Paint (FCP) under 1.5 seconds, bundle size under 150KB excluding images, 60fps scrolling
**Constraints**: Must comply with WCAG 2.1 AA accessibility standards, mobile-first responsive design, dark/light mode support
**Scale/Scope**: Single-book website with 5 chapters, 2 topics per chapter, supporting multiple concurrent readers

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Compliance Verification

| Constitution Requirement | Status | Verification |
|--------------------------|--------|--------------|
| Zero External UI Libraries Except shadcn/ui & Tailwind | ✅ PLANNED | Using only Tailwind CSS and shadcn/ui components, no additional UI libraries |
| Mobile-First Glassmorphism + Gradient Design | ✅ PLANNED | Design will follow mobile-first principles with glassmorphism effects and gradients |
| MDX Content Management | ✅ PLANNED | All book content will be in MDX format in /content/chapters/ directory |
| Performance Optimization | ✅ PLANNED | Targeting <1.5s FCP and <150KB bundle size with optimization techniques |
| Dark/Light Mode Toggle | ✅ PLANNED | Application will include theme toggle with user preference persistence |
| Full Accessibility Compliance | ✅ PLANNED | Will implement WCAG 2.1 AA compliance with proper ARIA and semantic HTML |
| TypeScript with Strict Mode | ✅ PLANNED | All code will be written in TypeScript with strict mode enabled |
| 5 Pages Only (Home, Book, About, Contact) | ✅ PLANNED | Project will maintain exactly 4 pages as specified |
| Next.js 15 with App Router | ✅ PLANNED | Using Next.js 15 with App Router as required |
| Vercel Deployment | ✅ PLANNED | Planning for Vercel deployment for production hosting |

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-book-website/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
# Next.js 15 Web Application with App Router
.
├── app/                          # Next.js App Router pages
│   ├── globals.css              # Global styles and Tailwind imports
│   ├── layout.tsx               # Root layout with theme provider
│   ├── page.tsx                 # Home page (Hero + Chapter cards)
│   ├── about/page.tsx           # About page (Author bio + vision)
│   ├── contact/page.tsx         # Contact page (Waitlist form)
│   ├── book/                    # Book section
│   │   ├── page.tsx             # Book page (MDX loader + progress bar + TOC)
│   │   └── [chapter]/page.tsx   # Individual chapter pages (if needed)
│   └── error.tsx                # Error boundary component
├── components/                  # Reusable UI components
│   ├── ui/                      # shadcn/ui components (button, card, etc.)
│   ├── theme-provider.tsx       # Theme context provider
│   ├── navigation.tsx           # Navigation component
│   ├── chapter-card.tsx         # Chapter display component
│   ├── progress-bar.tsx         # Reading progress indicator
│   ├── toc.tsx                  # Table of contents component
│   ├── waitlist-form.tsx        # Waitlist form component
│   └── mdx-components.tsx       # Custom MDX components
├── lib/                         # Utility functions and helpers
│   ├── utils.ts                 # General utility functions
│   ├── theme.ts                 # Theme-related utilities
│   └── waitlist.ts              # Waitlist management functions
├── content/                     # Content files
│   └── chapters/                # MDX book content
│       ├── chapter-1.mdx        # Chapter 1 with 2 topics
│       ├── chapter-2.mdx        # Chapter 2 with 2 topics
│       ├── chapter-3.mdx        # Chapter 3 with 2 topics
│       ├── chapter-4.mdx        # Chapter 4 with 2 topics
│       └── chapter-5.mdx        # Chapter 5 with 2 topics
├── public/                      # Static assets
│   ├── images/                  # Image assets (book cover, author photo)
│   └── favicon.ico              # Website favicon
├── styles/                      # Additional style files
│   └── glassmorphism.css        # Custom glassmorphism styles
├── types/                       # TypeScript type definitions
│   ├── index.ts                 # Global type definitions
│   └── content.ts               # Content-related types
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore file
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Project dependencies and scripts
└── README.md                    # Project documentation
```

**Structure Decision**: Single web application using Next.js 15 App Router architecture. This structure follows Next.js best practices while incorporating the required technologies (Tailwind CSS, shadcn/ui, MDX) and meeting all constitutional requirements. The content is separated into the /content/chapters/ directory as mandated by the constitution for MDX content management.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

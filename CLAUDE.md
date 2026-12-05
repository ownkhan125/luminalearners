@AGENTS.md

# Lumina Learners — Project Instructions

## About the project

Lumina Learners is [one sentence: what the website does and for whom].

The developer is mid-level and must be able to read, own and extend every file without help.
Clarity always beats cleverness.

The full rulebook is `docs/workflow.pdf`. This file and `.claude/rules/styling.md` are its working summary.

## Stack

- Next.js (latest), App Router, JavaScript only (`.js` / `.jsx`). No TypeScript.
- Tailwind CSS v4 for layout + plain CSS files for the look. Styling rules: `.claude/rules/styling.md`.
- Animation library: Motion (`motion` package, import from `"motion/react"`). Approved by the owner.
- 3D / scroll libraries (Three.js, GSAP, ...): not used. Only after a separate owner approval.
- Fonts via `next/font/google`, loaded once in `app/layout.jsx`: Space Grotesk (display: headings, logo)
  and Source Sans 3 (main: body, buttons). Colors: Amber Honey + Space Indigo (see styling.md).

## Commands

- `npm run dev` — start local server
- `npm run build` — production build
- `npm run lint` — run ESLint

## Folder structure

- `app/` — routes and pages only. A `page.jsx` only composes section components.
- `app/(site)/` — public pages that share the navbar and footer (the folder name is not part of the URL).
- `app/api/<name>/route.js` — backend endpoints (only when the project needs them).
- `components/layout/` — Navbar, Footer.
- `components/sections/` — page sections (HeroSection, FeaturesSection).
- `components/ui/` — small reusable pieces (Button, Card, Badge, FormField).
- `components/<feature>/` — all pieces of one bigger feature (e.g. `components/booking/`).
- `lib/` — helpers and third-party API calls, one file per service.
- `styles/` — CSS files (see styling rules).
- `public/images/` — images.

## Code rules

- Write code a mid-level developer can understand in one read. No clever abstractions,
  no custom hooks, no React Context, no state libraries unless I ask.
- One component per file. Component files use PascalCase (`HeroSection.jsx`).
  Folders, routes and CSS files use kebab-case.
- Use descriptive, professional names: `handleContactSubmit`, `isMenuOpen`, `activeTab`.
  Never `data`, `temp`, `x`, `fn`.
- Create a reusable component only when the same UI appears 2 or more times.
  Keep its props simple (title, text, icon, children, variant).
- If a file grows past ~150 lines, ask me before splitting it.
- Add `"use client"` only to components that need it (state, events, browser APIs, animation).
- Import with the `@/` alias: `import Button from "@/components/ui/Button"`.

## Static text

- Write all static text (headings, paragraphs, button labels, card titles) directly in the JSX,
  at the exact place it appears on the page.
- Do NOT put static text in JSON files, constants files, or arrays rendered with `.map()`.
- Use `.map()` only for dynamic data from an API or database.
- Repeated components get their text as props at the place they are used:

```jsx
<FeatureCard title="Fast setup" text="Ready in one day." />
<FeatureCard title="Real support" text="A human answers every message." />
```

- All UI text and all code comments are in English.

## Comments

- Add a short English comment above every component and above any logic that is not obvious.
- Mark each major JSX block, for example: `{/* Hero: headline and call-to-action buttons */}`
- Do not comment obvious lines.

## Global state exceptions

- None yet. (No Context by default. Each approved exception is written here by name.)

## How to work with me

- Work from `PLAN.md`, one step at a time. Mark a finished step with ✅.
- Before creating or changing more than 3 files, show the plan (file names + purpose)
  and wait for my approval.
- No guessing: check the code or the official docs (`node_modules/next/dist/docs/`) before using an API.
- After each task, give a short summary: files created or changed, and where each new component,
  function and CSS class lives. End with "Your tasks: ..." or "Your tasks: none".
- Never rewrite or delete code I did not ask you to touch.
- When I say "do not change anything", only read files, run read-only commands, and report. No edits.
- Never install packages, tools or skills without asking me first.
- Every step must pass `npm run lint` and `npm run build`.
- I write in Roman Urdu; reply in Roman Urdu, but everything inside the project stays in English.

# Lumina Learners — Plan

This file is the single source of truth for what we build and in which order.
Every step is small, gets its own commit, and starts only after the owner approves it.
When a step is done, it gets a ✅.

## 1. What the website does

[2-3 lines: who visits, what they can do, what the owner gets.]

## 2. Decisions (already agreed)

| Topic | Decision |
|---|---|
| Pages | [Home, About, Contact ...] |
| Design style | Clean flat, Amber Honey + Space Indigo, Space Grotesk + Source Sans 3 (styling.md → Design system) |
| Animation library | Motion (`motion` package) |
| 3D / scroll libraries | Not used (no Three.js, no GSAP) |
| Data | [dummy content first / API later] |

## 3. Ground rules

1. All rules in `CLAUDE.md` and `.claude/rules/styling.md` apply to every step.
2. No new package without the owner's approval.
3. One file per job; if something breaks, only one file needs to be opened.

## 4. Steps

### Part A — Foundation
- [x] ✅ **Step 1 — Setup.** Rule files, styles/ skeleton, globals.css, root layout with the font.
- [x] ✅ **Step 2 — Theme.** Fill theme.css and the "Design system" part of styling.md with the owner's choices.
- [ ] **Step 3 — UI kit.** First reusable pieces (Button, Card) + their CSS classes.
- [ ] **Step 4 — Layout.** Navbar and Footer in app/(site)/layout.jsx.

### Part B — Pages
- [x] ✅ **Step 4b — Coming soon screen.** Home shows only a centered "Coming Soon" title with a Motion
  load animation and a "Contact us" button that opens a modal with a name + phone (country select) + email form (UI only, nothing saved).
  Navbar and Footer are hidden for now (files kept).
- [ ] **Step 5 — Landing page: [Section name].**
- [ ] **Step 6 — Landing page: [Section name].**

### Part C — Finish
- [ ] **Step 7 — Polish.** not-found, error and loading pages, metadata, README, deploy.

## 5. Owner's manual tasks

| Step | Task |
|---|---|
| 2 | Decide colors, font and design style |
| 5 | Add images to public/images/ |

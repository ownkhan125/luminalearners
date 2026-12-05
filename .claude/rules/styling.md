# Styling rules

## Who controls what

- **CSS** (files in `styles/`) controls the LOOK: colors, gradients, fonts, font sizes, font weights,
  line height, letter spacing, shadows, border radius, borders, backgrounds, blur and other effects,
  hover/active/focus/disabled looks, transitions, keyframe animations, responsive font sizes.
- **Tailwind** controls the LAYOUT: flex, grid, gap, padding, margin, width, height, max-width,
  position, inset, z-index, display, overflow, order, and layout changes between screen sizes.
- Do NOT use Tailwind for colors, font sizes, font weights, shadows, border radius or borders.
  Use a CSS class.
- Do NOT configure a Tailwind theme: no `@theme` block, no config extensions. Default utilities only.
- No arbitrary values like `w-[437px]` or `text-[#123456]`. If needed, add a variable + a CSS class.
- Keep Tailwind class lists short (about 8 utilities max per element).
  If an element needs more, move the visual part into a CSS class.
- Class order on an element: our CSS class(es) first, then Tailwind utilities:
  `className="card p-6 md:p-8"`.
- No inline `style={{ }}` for looks. Only for values computed at runtime (e.g. a progress width).

## CSS files

- `styles/theme.css` — `:root` variables only (colors, gradients, font, font sizes, weights, radius,
  shadows, special sizes). The ONLY file with raw values like hex colors.
- `styles/base.css` — `body`, headings, links, and text helper classes (`.text-muted`, `.text-lead`).
- `styles/components.css` — reusable look classes (`.card`, `.button`, `.badge`, `.input`, ...).
- `styles/responsive.css` — the ONLY file with media queries.
- `app/globals.css` imports Tailwind first, then the files above in this order.
- Class names are kebab-case and descriptive (`.card`, `.button-secondary`, `.hero-title`).
- Put a one-line comment above each class saying where it is used.
- Every value inside a class comes from a variable in `theme.css` (`var(--...)`).
- A new class is added to `components.css` only when the first component needs it.
- Variants and states are separate classes next to the base class: `button button-secondary`,
  `tab tab-active`. Not new copies of the whole class.
- Name by role, not by appearance: `.button-secondary` not `.button-white`; `--color-primary` not `--color-blue`.

## Design system (filled in per project)

- Style: clean and flat, light warm background, amber accents on deep indigo text.
- Brand palette: **Amber Honey `#edaa25`** + **Space Indigo `#2d334b`**. Every other color is a tint
  or shade of these two. Use the ROLE variables in classes, never `--brand-*` directly.
- Colors (role → variable → value):
  - Page background → `--color-background` → `#fdfbf6` (warm off-white)
  - Cards / panels → `--color-surface` → `#ffffff`
  - Text → `--color-text` → Space Indigo `#2d334b`
  - Muted text → `--color-text-muted` → `#5c6178`
  - Primary (main buttons, brand accents) → `--color-primary` → Amber Honey `#edaa25`
  - Text on primary → `--color-on-primary` → Space Indigo (white on amber fails contrast)
  - Secondary (secondary buttons, dark panels, footer) → `--color-secondary` → Space Indigo
  - Text on secondary → `--color-on-secondary` → `#ffffff`; muted → `--color-on-secondary-muted` → `#c4c7d4`
  - Highlight (badges, selection) → `--color-highlight` → `#fbecc9`
  - Borders → `--color-border` → `#e3e4ea`; focus ring → `--color-focus` → Space Indigo
  - Success → `--color-success` → `#2e7d4f`; error → `--color-error` → `#b3261e`
- Fonts:
  - Primary / display: **Space Grotesk** (`--font-display`) — h1, h2, h3 and the logo only.
    Weight 700 (`--font-weight-heading`), slightly tight letter spacing (`--letter-spacing-heading`).
  - Secondary / main: **Source Sans 3** (`--font-main`) — body, paragraphs, buttons, links, forms.
    Weights: body 400, buttons 600.
  - Accent (third font, very rare): **Asimovian** (`--font-accent`) — only for a few special words
    where a third font is truly needed (e.g. one decorative word or label). Weight 400 only.
    Never for body text, buttons or normal headings. Add its CSS class only when the first component needs it.
- Radius scale: small 8px / medium 12px / large 20px (cards) / full (buttons).
- Shadows: `--shadow-card` (soft indigo-tinted, cards), `--shadow-button` (amber glow, primary button).
- Background: plain `--color-background`. Footer is a dark Space Indigo panel.

## Responsive: exactly 3 screens

- Mobile: default styles, no media query.
- Tablet: `@media (min-width: 768px)`
- Desktop: `@media (min-width: 1024px)`
- These are the only media queries in CSS, and they live in `styles/responsive.css`.
- Font sizes change per screen by overriding the `--font-size-*` variables inside `:root`
  in those media queries. Components never get their own font media queries.
- For layout changes in JSX use only Tailwind `md:` (768px) and `lg:` (1024px).
  No `sm:`, `xl:`, `2xl:`.
- Build mobile first, then tablet, then desktop.
- Page width: every section container uses `mx-auto w-full max-w-6xl px-4`
  plus a vertical rhythm like `py-20 md:py-28`.

## Animation

- Interactions (hover, tap, scroll reveal, tabs, modals): Motion (`"motion/react"`) or CSS transitions.
- CSS `@keyframes` only for infinite background loops.
- Scroll-scrubbed / 3D choreography (GSAP, Three.js): not used unless the owner approves it separately.
- Animate only `transform` and `opacity`.
- Keep animation settings as a named constant at the top of the file
  (`const PANEL_SPRING = { type: "spring", bounce: 0.2, duration: 0.4 };`).
- Respect reduced motion: `useReducedMotion()` (if Motion is used) and `prefers-reduced-motion` in CSS.

## Accessibility (every interactive element)

- Real `<button>` for actions, `<a>` / `<Link>` for navigation.
- Every interactive class has a `:focus-visible` rule.
- Decorative icons get `aria-hidden="true"`; icon-only buttons get `aria-label`.
- Form errors: text under the field + `aria-invalid` + `aria-describedby`.

## Checklist before every commit

- [ ] `npm run lint` and `npm run build` pass.
- [ ] Checked on mobile, tablet (768) and desktop (1024+).
- [ ] No colors, font sizes, shadows, radius or borders from Tailwind.
- [ ] No arbitrary values `[...]`, no `@theme`, no inline style for looks.
- [ ] No raw values (hex, px sizes for looks) outside `theme.css`.
- [ ] Media queries only in `responsive.css`; JSX uses only `md:` and `lg:`.
- [ ] Every new class has a "used by" comment and a `:focus-visible` rule if interactive.
- [ ] Every component has a comment above it; major JSX blocks marked.
- [ ] Static text in the JSX, not in arrays / JSON.
- [ ] `"use client"` only where needed.
- [ ] Only `transform` / `opacity` animated; reduced motion handled.
- [ ] `git status` shows only files this step asked for.
- [ ] PLAN.md step marked ✅.

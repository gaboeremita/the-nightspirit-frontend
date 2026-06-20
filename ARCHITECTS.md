# The Nightspirit — Architecture Reference

> Ground truth for the frontend. Update this file when significant structural decisions are made.

---

## Tech stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.2.9 |
| Runtime | React | 19.2.4 |
| Language | TypeScript | ^5 |
| Styles | Tailwind CSS 4 | ^4 |
| CSS pipeline | `@tailwindcss/postcss` | ^4 |
| Icons | lucide-react | **not installed yet** |
| Backend | Laravel | (separate repo, not our concern) |

> Next.js 16 has breaking changes vs training data. Always read `node_modules/next/dist/docs/` before touching routing, rendering, or config.

---

## File structure (current)

```
app/
  globals.css          — design token layer + base reset
  layout.tsx           — root layout: fonts, metadata, <html> / <body>
  page.tsx             — ⚠️  still stock Next.js boilerplate, NOT branded
  favicon.ico
  components/
    index.tsx          — barrel re-export (PascalCase paths)
    button.tsx
    card.tsx
    badge.tsx
    divider.tsx
    input.tsx
public/
  *.svg                — stock Next.js assets, not brand assets
  logo/                — ⚠️  does not exist yet
  art/                 — ⚠️  does not exist yet
SKILL.md               — full design system (invocable skill: /thenightspirit-design)
ARCHITECTS.md          — this file
CLAUDE.md              — agent instructions
AGENTS.md              — Next.js version warning
```

---

## Design system implementation status

The design system is fully specified in `SKILL.md`. Implementation status:

### `globals.css` — COMPLETE
All `@theme` tokens wired. `:root` semantic properties wired. Base reset applied.

Tokens **beyond** what SKILL.md spec shows (confirmed present, keep them):
- `--shadow-inset` — subtle inner bevel used by Input
- `--text-glow-gold` — 18px gold text shadow for hero headlines
- `--ring` — compound focus ring (used by `:focus-visible`)
- `--texture-grain` — inline SVG noise, referenced by Card's GrainOverlay
- `--grain-opacity: 0.06`
- `--ease-in-out` — additional easing curve
- `--control-sm/md/lg` — 32/40/52px control heights
- `--container: 1200px` / `--container-narrow: 760px`

Base styles beyond SKILL.md spec (all on-brand, keep):
- `body`: `font-family`, `font-size: 1.125rem`, `line-height: 1.62`, `font-feature-settings`, `-webkit-font-smoothing`, `text-rendering`
- `h1–h6`: margin, color, font-family, font-weight, line-height, letter-spacing
- `p`: margin, `max-width: 68ch`
- `a`: color, text-decoration, transition on color
- `img`: `max-width: 100%; display: block`

### `layout.tsx` — COMPLETE
- 4 fonts loaded via `next/font/google` with `display: "swap"` (SKILL.md spec omits this — it's a correct addition)
- CSS variables set on `<html>` via `.variable`
- Metadata: title "The Nightspirit", description matches brand voice ("What dwells in darkness is real — but it is not sovereign.")
- `<body>` has `min-h-full flex flex-col` — sets up full-height flex column layout

### Components — COMPLETE (5/5 shipped)

All components live in `app/components/`. They are server components unless they need client state, in which case `"use client"` is declared.

#### `Button` (`"use client"`)
- Variants: `primary | secondary | ghost | danger`
- Sizes: `sm (h-8) | md (h-10) | lg (h-[52px])`
- Props: `fullWidth`, `disabled`, `leftIcon`, `rightIcon`, all native `<button>` attrs
- Extends `ButtonHTMLAttributes<HTMLButtonElement>`

#### `Card` (`"use client"` — hover state)
- Props: `framed`, `interactive`, `padding (none|sm|md|lg)`, `grain`
- `framed`: gold-700 outer border + gold-700 inner border + 4 corner tick `<span>`s
- `interactive`: hover lifts 2px, shadow-lg + glow-gold-sm, border brightens
- `grain`: injects `GrainOverlay` div (SVG noise, 6% opacity, mix-blend-overlay)
- `CornerTick` sub-component handles the 4 positions; brightens on hover when interactive

#### `Badge` (server component)
- Variants: `neutral | gold | ember | solid | outline`
- Sizes: `sm | md`
- `dot`: 6px circle with `shadow-[0_0_8px_currentColor]` glow

#### `Divider` (server component)
- `ornament`: gold diamond (rotated square, gold-400, glow-gold-sm)
- `label`: Cinzel display font, gold-300, tracked wide
- No ornament/label: plain gold gradient rule

#### `Input` (`"use client"` — focus state)
- Props: `label`, `hint`, `error`, `size (sm|md|lg)`, `leftIcon`
- Focus: gold-400 border + glow-gold-sm shadow
- Error: ember-500 border, ember-300 label + message text
- Auto-generates ID with `useId()` for label association
- Wraps input in a styled container div (border/bg live on the wrapper, not the input)

### Barrel export — POTENTIAL CASING BUG
`app/components/index.tsx` imports from `./Button`, `./Input`, `./Badge`, `./Card`, `./Divider` (PascalCase). Actual files on disk are lowercase (`button.tsx` etc.).

macOS is case-insensitive so this works locally. **It will break on Linux (Vercel, CI).** Fix: either rename files to PascalCase or fix the barrel to lowercase.

---

## What is NOT built yet

| Item | Notes |
|---|---|
| `app/page.tsx` | Still stock Next.js boilerplate — needs replacing with branded home |
| `public/logo/` | `nightspirit-logo-gold.png`, `nightspirit-logo-bone.png`, `nightspirit-logo-black.png` |
| `public/art/` | Album covers and key art |
| `lucide-react` | Referenced in SKILL.md, not in `package.json` yet |
| Navigation component | Specified in SKILL.md, not built |
| Any page routes | No `app/(pages)/` structure yet |
| Grain overlay as a standalone component | Currently embedded in Card; may need extraction |

---

## Key design constraints (quick reference)

> Full rules in `SKILL.md`. These are the ones most likely to be violated by default.

- **Background is always near-black.** `--bg-base: #070a0a`. Never light, never white.
- **Gold (`#cf8d24`) is the only true accent.** Ember/blood is firelight and danger — not UI chrome.
- **Corners max 6px** (`rounded-none` to `rounded-[6px]`). Badges/pills use `rounded-full`.
- **No emoji.** Unicode ornaments only: `◆ ✦ † ✝ ⁂`
- **No bouncy motion.** 220ms ease-out or 800ms smolder. No springs, no overshoot.
- **Four fonts only** — gothic (Grenze Gotisch), display (Cinzel), body (EB Garamond), ui (Hanken Grotesk).
- **Ember is NOT a UI colour.** Never on buttons or nav. Only danger status and atmospheric imagery.
- **Band voice:** "we" / "The Nightspirit". Never "I". Copy is defiant, prophetic, earnest. No hype.
- **Track titles:** Roman numeral + ALL CAPS. UI labels: UPPERCASE + tracked. Prose: sentence case.
- **One primary button per view.** Every other interactive element is secondary/ghost.

---

## Component usage patterns

```tsx
// Import from barrel
import { Button, Card, Badge, Divider, Input } from "@/app/components";

// Primary CTA (one per view)
<Button variant="primary" size="lg">LISTEN NOW</Button>

// Album card with gold frame motif
<Card framed interactive grain padding="lg">
  ...
</Card>

// Section separator with ornament
<Divider ornament />

// Section separator with label
<Divider label="DISCOGRAPHY" />

// Release badge
<Badge variant="gold" dot>MMXXIV</Badge>

// Form field
<Input label="Email" hint="For the mailing list" placeholder="your@email.com" />
```

---

## Conventions

- Components: server by default, `"use client"` only when state/effects needed
- Tailwind classes: used directly; CSS custom properties via `[var(--name)]` syntax
- No component files import from each other (flat structure currently)
- All component files: lowercase filenames, PascalCase exports
- Grain overlay: use `--texture-grain` CSS var + `--grain-opacity: 0.06` pattern from Card

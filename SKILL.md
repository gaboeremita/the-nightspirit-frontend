---
name: thenightspirit-design
description: Use this skill to generate well-branded interfaces and assets for The Nightspirit (melodic black metal band). Contains the full design system — colors, type, spacing, effects, content voice, component patterns, and Next.js + Tailwind 4 integration rules. Use for any frontend work on the band's website.
user-invocable: true
---

# The Nightspirit — Design System

> **The one rule:** near-total darkness with a single glowing light. The light is amber-gold (`#cf8d24` — the logo/title colour). Blood-ember red is secondary heat, never UI chrome.

If the user invokes this skill with no other guidance, ask what they want to build, ask a few sharp questions, and act as an expert designer producing production-ready Next.js + Tailwind code that follows every rule below.

---

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (via `@tailwindcss/postcss`)
- **Laravel** backend (not your concern for frontend work)
- Icons: **Lucide React** (`lucide-react`) — monoline, 1.5px stroke, 16–20px

---

## Next.js integration

### Fonts — `layout.tsx`

Use `next/font/google` for all four typefaces. Set CSS variables on `<html>`:

```tsx
import { Grenze_Gotisch, Cinzel, EB_Garamond, Hanken_Grotesk } from "next/font/google";

const gothic = Grenze_Gotisch({
  variable: "--font-gothic",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});
const display = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});
const body = EB_Garamond({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const ui = Hanken_Grotesk({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// On <html>:
className={`${gothic.variable} ${display.variable} ${body.variable} ${ui.variable} h-full antialiased`}
```

### globals.css

Wire all design tokens into Tailwind 4's `@theme` block. The full `globals.css` should look like:

```css
@import "tailwindcss";

@theme inline {
  /* ---- Fonts ---- */
  --font-gothic:  var(--font-gothic), "Times New Roman", serif;
  --font-display: var(--font-display), "Trajan Pro", Georgia, serif;
  --font-body:    var(--font-body), Georgia, "Times New Roman", serif;
  --font-ui:      var(--font-ui), system-ui, -apple-system, sans-serif;

  /* ---- Colors ---- */
  --color-ink-900: #070a0a;
  --color-ink-850: #0b0f0f;
  --color-ink-800: #101515;
  --color-ink-750: #141a1a;
  --color-ink-700: #181f1f;
  --color-ink-650: #1f2727;
  --color-ink-600: #28312f;
  --color-ink-500: #36403e;
  --color-ink-400: #4a5552;

  --color-ash-500: #5c635d;
  --color-ash-400: #7b8079;
  --color-ash-300: #9da198;
  --color-ash-200: #c0bdb0;
  --color-ash-100: #d8d3c5;
  --color-bone-50: #ece6d7;
  --color-bone-00: #f6f1e6;

  --color-gold-100: #f6dc9e;
  --color-gold-200: #ecc066;
  --color-gold-300: #e0a641;
  --color-gold-400: #cf8d24;
  --color-gold-500: #a86e1a;
  --color-gold-600: #7c4f12;
  --color-gold-700: #4d310c;

  --color-ember-300: #e4631f;
  --color-ember-400: #c24a1a;
  --color-ember-500: #9e2b12;
  --color-ember-600: #6e1a0e;
  --color-ember-700: #3a0f08;
  --color-blood: #8e1f12;

  --color-moss-400: #5b7a52;
  --color-frost-400: #6f8c92;

  /* ---- Spacing (4px grid) ---- */
  --spacing-0: 0;
  --spacing-px: 1px;
  --spacing-1: 0.25rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --spacing-5: 1.5rem;
  --spacing-6: 2rem;
  --spacing-7: 2.5rem;
  --spacing-8: 3rem;
  --spacing-9: 4rem;
  --spacing-10: 5rem;
  --spacing-12: 6rem;
  --spacing-16: 8rem;

  /* ---- Border radius (tight — record sleeve, not SaaS) ---- */
  --radius-none: 0;
  --radius-sm: 2px;
  --radius-md: 3px;
  --radius-lg: 4px;
  --radius-xl: 6px;
  --radius-pill: 999px;
}

/* ---- Semantic custom properties (use these in components) ---- */
:root {
  /* Surfaces */
  --bg-base:        #070a0a;
  --bg-raised:      #101515;
  --surface-card:   #181f1f;
  --surface-inset:  #0b0f0f;
  --surface-hover:  #1f2727;
  --surface-overlay: rgba(7, 10, 10, 0.78);
  --scrim:          rgba(4, 6, 6, 0.72);

  /* Borders */
  --border-hairline: #36403e;
  --border-soft:     #28312f;
  --border-strong:   #4a5552;
  --border-gold:     #4d310c;
  --border-gold-lit: #a86e1a;

  /* Text */
  --text-heading:   #ece6d7;
  --text-body:      #d8d3c5;
  --text-secondary: #9da198;
  --text-muted:     #7b8079;
  --text-faint:     #5c635d;
  --text-on-accent: #070a0a;

  /* Accent */
  --accent:          #cf8d24;
  --accent-bright:   #e0a641;
  --accent-deep:     #7c4f12;
  --accent-secondary: #c24a1a;
  --link:            #e0a641;
  --link-hover:      #ecc066;

  /* Status */
  --danger:  #9e2b12;
  --warning: #cf8d24;
  --success: #5b7a52;
  --info:    #6f8c92;

  /* Focus ring */
  --focus-ring: #e0a641;

  /* Shadows */
  --shadow-sm:  0 1px 2px rgba(0,0,0,0.5);
  --shadow-md:  0 4px 14px rgba(0,0,0,0.55);
  --shadow-lg:  0 18px 48px rgba(0,0,0,0.62);
  --shadow-xl:  0 32px 80px rgba(0,0,0,0.7);

  /* Gold glow (the only emitted light) */
  --glow-gold-sm: 0 0 12px rgba(207,141,36,0.30);
  --glow-gold:    0 0 28px rgba(207,141,36,0.38);
  --glow-gold-lg: 0 0 56px rgba(207,141,36,0.45);
  --glow-ember:   0 0 32px rgba(158,43,18,0.45);

  /* Gradients */
  --grad-sky:     linear-gradient(180deg, #2a120a 0%, #160d0c 38%, #070a0a 100%);
  --grad-scrim-b: linear-gradient(180deg, transparent 0%, rgba(7,10,10,0.85) 80%, #070a0a 100%);
  --grad-scrim-t: linear-gradient(180deg, #070a0a 0%, transparent 60%);
  --grad-halo:    radial-gradient(60% 50% at 50% 30%, rgba(207,141,36,0.10) 0%, transparent 70%);

  /* Motion */
  --ease-out:     cubic-bezier(0.2, 0.7, 0.25, 1);
  --ease-smolder: cubic-bezier(0.4, 0.0, 0.1, 1);
  --dur-fast:     120ms;
  --dur-base:     220ms;
  --dur-slow:     420ms;
  --dur-smolder:  800ms;
}

/* ---- Base reset ---- */
body {
  background-color: var(--bg-base);
  background-image: var(--grad-halo);
  background-repeat: no-repeat;
  color: var(--text-body);
}

::selection { background: #7c4f12; color: #f6f1e6; }

:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px #070a0a, 0 0 0 4px #cf8d24, var(--glow-gold-sm);
}

hr {
  border: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #7c4f12, transparent);
}
```

---

## Color system

### Neutrals — cool near-black → warm bone
| Token         | Hex       | Usage                        |
|---------------|-----------|------------------------------|
| `ink-900`     | `#070a0a` | Page ground (deepest void)   |
| `ink-850`     | `#0b0f0f` | Inset surface                |
| `ink-800`     | `#101515` | Raised ground                |
| `ink-700`     | `#181f1f` | Card surface                 |
| `ink-650`     | `#1f2727` | Hover surface                |
| `ink-600`     | `#28312f` | Soft border                  |
| `ink-500`     | `#36403e` | Hairline border              |
| `ink-400`     | `#4a5552` | Strong border / disabled     |
| `ash-500`     | `#5c635d` | Faint text, inactive icons   |
| `ash-400`     | `#7b8079` | Muted text                   |
| `ash-300`     | `#9da198` | Secondary text               |
| `ash-200`     | `#c0bdb0` | High-contrast secondary      |
| `ash-100`     | `#d8d3c5` | Body text (warm)             |
| `bone-50`     | `#ece6d7` | Headings, brightest bone     |
| `bone-00`     | `#f6f1e6` | On-accent contrast           |

### Amber-gold — the glow
| Token         | Hex       | Usage                        |
|---------------|-----------|------------------------------|
| `gold-100`    | `#f6dc9e` | Lightest gold                |
| `gold-200`    | `#ecc066` | Link hover                   |
| `gold-300`    | `#e0a641` | Link, accent bright          |
| `gold-400`    | `#cf8d24` | **BASE** — logo, accent      |
| `gold-500`    | `#a86e1a` | Lit border                   |
| `gold-600`    | `#7c4f12` | Deep gold, selection bg      |
| `gold-700`    | `#4d310c` | Gold hairline on black       |

### Ember / blood — the fire (secondary, never UI chrome)
| Token         | Hex       | Usage                        |
|---------------|-----------|------------------------------|
| `ember-300`   | `#e4631f` | Bright ember                 |
| `ember-400`   | `#c24a1a` | Ember                        |
| `ember-500`   | `#9e2b12` | Crimson / danger             |
| `ember-600`   | `#6e1a0e` | Blood                        |
| `ember-700`   | `#3a0f08` | Charred                      |
| `blood`       | `#8e1f12` | Signature blood red          |

### Support (rare)
| Token         | Hex       | Usage                        |
|---------------|-----------|------------------------------|
| `moss-400`    | `#5b7a52` | Success / "alive"            |
| `frost-400`   | `#6f8c92` | Info / cold light            |

---

## Typography

Four voices. Never deviate.

| Role             | Family            | When to use                                  |
|------------------|-------------------|----------------------------------------------|
| **Gothic display** | `font-gothic` (Grenze Gotisch) | Hero headlines, big song titles. Dark, condensed, sharp. |
| **Engraved caps** | `font-display` (Cinzel) | Section titles, eyebrows, nav, labels. **Always uppercase**, letter-spacing `tracking-[0.16em]`+ |
| **Body**          | `font-body` (EB Garamond) | Prose, bios, lyrics. Leading 1.62. |
| **Interface**     | `font-ui` (Hanken Grotesk) | Buttons, captions, data, form chrome. Quiet, never shouts. |

### Type scale
| Token    | Size       | Tailwind class          |
|----------|------------|-------------------------|
| 2xs      | 11px       | `text-[0.6875rem]`      |
| xs       | 12px       | `text-xs`               |
| sm       | 14px       | `text-sm`               |
| base     | 16px       | `text-base`             |
| md       | 18px       | `text-lg`               |
| lg       | 22px       | `text-[1.375rem]`       |
| xl       | 28px       | `text-[1.75rem]`        |
| 2xl      | 36px       | `text-4xl`              |
| 3xl      | 48px       | `text-5xl`              |
| 4xl      | 64px       | `text-[4rem]`           |
| 5xl      | 88px       | `text-[5.5rem]`         |
| hero     | clamp(3rem, 9vw, 7.5rem) | `text-[clamp(3rem,9vw,7.5rem)]` |

### Casing & tracking rules
- **Headings / section titles** → uppercase, `tracking-[0.06em]`
- **Eyebrows** (e.g. "DISCOGRAPHY") → uppercase, `tracking-[0.16em]` or `tracking-[0.32em]` for spaced micro-labels like `MMXXIV`
- **Buttons / nav** → uppercase, `tracking-[0.16em]`
- **Body** → sentence case, normal tracking

---

## Spacing & shape

- **4px base grid.** Use Tailwind spacing: `p-1` = 4px, `p-2` = 8px, `gap-6` = 24px, etc.
- **Corners are tight.** `rounded-none` to `rounded-[4px]` max. This is a record sleeve, not a dashboard. Use `rounded-full` only on badges/pills.
- **Border widths:** hairline = 1px, thin = 1.5px, medium = 2px.
- **Control heights:** sm = 32px, md = 40px, lg = 52px.
- **Container:** max-w-[1200px], narrow: max-w-[760px].

---

## Effects

### Shadows (deep, cool)
```
shadow-sm:  0 1px 2px rgba(0,0,0,0.5)
shadow-md:  0 4px 14px rgba(0,0,0,0.55)
shadow-lg:  0 18px 48px rgba(0,0,0,0.62)
shadow-xl:  0 32px 80px rgba(0,0,0,0.7)
```

### Gold glow (the only emitted light in the system)
```
glow-gold-sm: 0 0 12px rgba(207,141,36,0.30)
glow-gold:    0 0 28px rgba(207,141,36,0.38)
glow-gold-lg: 0 0 56px rgba(207,141,36,0.45)
glow-ember:   0 0 32px rgba(158,43,18,0.45)
```
Apply with `shadow-[var(--glow-gold)]` etc.

### The gold frame motif (from the album sleeve)
A thin gold border + inset second rule + corner ticks. Use on hero/feature cards:
```tsx
// Outer: border border-gold-700
// Inner: a nested div with border border-gold-700 and four 12×12px corner tick spans
// Corner ticks: absolute, 2px gold border on two adjacent sides
```

### Gradients
- `--grad-sky`: warm ember top → cool void bottom (the cover-art temperature drop)
- `--grad-scrim-b`: bottom protection scrim for text over imagery
- `--grad-halo`: faint gold radial vignette behind hero content
- Apply grain overlay for the dusty brand texture

### Motion
- **Slow and heavy.** Standard: 220ms `cubic-bezier(0.2, 0.7, 0.25, 1)`. Smolder: 800ms `cubic-bezier(0.4, 0, 0.1, 1)`.
- **No bounces. No springs. No playful overshoot.**
- Honour `prefers-reduced-motion`.
- Use Tailwind: `transition-colors duration-200 ease-out`, or the custom easing vars for smolder.

---

## Hover & press states

| Element              | Hover                                             | Press              |
|----------------------|---------------------------------------------------|--------------------|
| Primary button (gold)| Brighten to `gold-300`, glow intensifies           | `translateY(1px)`  |
| Secondary button     | Faint translucent gold wash bg, text warms         | `translateY(1px)`  |
| Ghost button         | `surface-hover` bg, text brightens to `bone-50`   | `translateY(1px)`  |
| Interactive card     | Lift 2px, `shadow-lg` + faint gold glow            | —                  |
| Link                 | `gold-200`                                         | —                  |
| Input                | Gold ring "catches like an ember" on **focus** only | —                  |

---

## The band

Melodic black metal from Chihuahua, Mexico. Members: César Nevárez (Vocals), Daniel Castañeda (Guitars, artistic direction, primary composer), Edwin Arizmendi (Guitars), Mario Romero (Bass), Gabriel Ontiveros (Keyboards, orchestral arrangements), Nekron (Drums). Logo by Christophe Szpajdel (*Lord of the Logos*). Artwork by Isaí Omega (Heráldica). Debut album: *When Feathers Turn to Ashes* (MMXXIV, 8 tracks).

---

## Content voice

### Stance — the most important thing to understand

The Nightspirit is **not** glorifying darkness. The lyrics enter the perspective of fallen angels, witches, and Lucifer — but the band's own voice is one of **confrontation and defiance**. From the artist statement:

- *"These songs are not an exaltation of darkness, but a confrontation with it. A descent into the depths, not to belong there — but to defy it."*
- *"Faith is not submission — it is defiance. It is the blade drawn against the unseen. The will that refuses to bow."*
- *"What dwells in darkness is real — but it is not sovereign."*
- *"Let the shadows gather. Let the night speak its threats. It will not prevail."*

Any website copy, social post, or UI text must carry that weight. Never flippant. Never glorifying evil. Never sanitized either.

### Voice

- **Intense, prophetic, declarative.** Short sentences that land like verdicts. The lyrics use "I am" / "I shall" / "I will" (in-character). The band's own voice uses em-dashes and ellipses for weight.
- **Earnest.** No irony, no winking distance. The band means every word.
- **Biblical / mythological register.** Words like *covenant*, *veil*, *morningstar*, *anointed*, *fiery stones*, *pyre*, *redemption* are native vocabulary.
- **Spanish-speaking band writing in English.** The phrasing is sometimes formal or archaic ("thou wast the key", "O sisters of my line, I claim to thee") — that formality is a feature, not a mistake.

### Person

- **Lyrics:** first person from character perspectives ("I am the snake of Eden"). Also second person: "hear this: you are not abandoned".
- **Band voice** (website, artist statements): "this record", "these songs" (third person about the work). Addresses the listener as **you**. The band is **we**.
- **Never "I" as the band.** Individual members have names; the entity is The Nightspirit.

### Casing (from the booklet)

- **Track titles** — Roman numeral + ALL CAPS: `VII. WHEN FEATHERS TURN TO ASHES`
- **Section headers** — UPPERCASE, tracked: `CREDITS`, `ARTIST STATEMENT`, `SPECIAL THANKS`
- **Member names** — ALL CAPS name, sentence case role: `DANIEL CASTAÑEDA — Guitars`
- **Lyricist credits** — sentence case, parenthetical: `(Lyrics by Castañeda)`
- **Body / prose** — sentence case, italic for emphasis
- **UI labels / nav / buttons** — UPPERCASE, tracked: `MUSIC · SHOWS · JOURNAL · STORE`
- **Years** — Roman numerals, tracked wide: `MMXXIV`

### Tone

Defiant. Heavy. Prophetic. Sincere. The band confronts darkness with the weight of faith and fire. Avoid: hype, corporate language, anything ironic or jokey, exclamation marks (rare — only in the most intense lyric lines).

### Emoji

**Never.** The booklet uses a custom gold sigil/cross ornament as a divider. Use the Divider component or unicode ornaments (`◆`, `✦`, `†`).

---

## Component patterns

Build all components as server components by default; add `"use client"` only when state/effects are needed. Use Tailwind classes; reference CSS custom properties with `[var(--name)]` syntax where Tailwind doesn't have a built-in equivalent.

### Button
```tsx
// Variants: primary (gold fill — ONE per view), secondary (gold outline), ghost, danger (ember outline)
// Sizes: sm (h-8 px-4 text-[0.6875rem]), md (h-10 px-6 text-sm), lg (h-[52px] px-10 text-base)
// Always: uppercase, tracking-[0.16em], font-[family-name:var(--font-ui)], font-semibold, rounded-[2px]
// Primary: bg-gold-400 text-ink-900 border border-gold-300 shadow-[var(--glow-gold-sm)]
// Primary hover: bg-gold-300 shadow-[var(--glow-gold)]
// Secondary: bg-transparent text-gold-200 border border-gold-600
// Secondary hover: bg-gold-400/8 border-gold-400 text-gold-100
// Ghost: bg-transparent text-ash-200 border border-transparent
// Ghost hover: bg-ink-650 text-bone-50
// Danger: bg-transparent text-ember-300 border border-ember-600
// Disabled: opacity-45 cursor-not-allowed
```

### Input
```tsx
// Inset field on the dark. Gold ring only on focus.
// Container: bg-[var(--surface-inset)] border border-ink-500 rounded-[2px] h-10 px-4
// Focus: border-gold-400 shadow-[var(--glow-gold-sm)]
// Error: border-ember-500, label turns ember-300
// Label: font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.16em] text-ash-300
// Hint: font-[family-name:var(--font-ui)] text-xs text-ash-400
// Error msg: text-xs text-ember-300
```

### Card
```tsx
// Surface: bg-ink-700 border border-ink-600 rounded-[3px] shadow-[var(--shadow-md)]
// Interactive: hover:translate-y-[-2px] hover:shadow-[var(--shadow-lg),var(--glow-gold-sm)] hover:border-ink-400
// Framed (sleeve motif): border-gold-700, nested inner border-gold-700, four 12×12px corner ticks with 2px gold borders
// Grain: add an absolutely-positioned overlay div with the SVG noise texture at 6% opacity
```

### Badge
```tsx
// Pill shape: rounded-full, uppercase, tracking-[0.06em], font-[family-name:var(--font-ui)], font-semibold, text-[0.6875rem]
// Variants: neutral (bg-ink-650 text-ash-200 border-ink-500), gold (bg-gold-400/12 text-gold-200 border-gold-600),
//   ember (bg-ember-400/16 text-ember-300 border-ember-600), solid (bg-gold-400 text-ink-900 border-gold-300),
//   outline (bg-transparent text-ash-300 border-ink-500)
// Optional glowing dot: 6×6px circle, currentColor, shadow-[0_0_8px_currentColor]
```

### Divider
```tsx
// A gold rule that fades at both ends.
// Two spans with flex-1 h-px, each a gradient from transparent to gold-600 (one reversed).
// Optional centre: diamond (6×6px rotated-45deg bg-gold-400 shadow-[var(--glow-gold-sm)])
// Or label: font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.32em] text-gold-300
```

### Nav pattern
```tsx
// Sticky top, bg-ink-900/80 backdrop-blur-md border-b border-ink-600
// Logo: the wordmark image (bone variant for nav), height ~28px
// Links: font-[family-name:var(--font-ui)] text-sm uppercase tracking-[0.12em] text-ash-200
// Active link: text-gold-300
// Hover: text-bone-50
// Separator: middle dot · or thin gold pipe
```

---

## Film grain overlay

Apply the dusty brand texture to any positioned container:
```tsx
<div className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay z-[1]"
  style={{backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`}} />
```

---

## Assets

Stored in `public/` (or wherever Next.js serves static files):
- `logo/nightspirit-logo-gold.png` — primary wordmark (gold on transparent), use on dark backgrounds
- `logo/nightspirit-logo-bone.png` — low-key wordmark (bone on transparent), use in nav/footer
- `logo/nightspirit-logo-black.png` — original black (for light contexts, rare)
- `art/` — album covers and key art. Always display with the scrim gradient over them for legible text.

---

## Iconography

- Use **Lucide React** (`lucide-react`). Monoline, 1.5px stroke, 16–20px size.
- Default color: `text-ash-300`. Active/hover: `text-gold-300`.
- Icons are used **sparingly** — the aesthetic is anti-clutter.
- **No emoji. No rounded "friendly" icons. No multicolor icons.**
- Unicode ornaments are on-brand: `◆` `✦` `†` `✝` `⁂`

---

## Hard rules — NEVER do these

1. **No emoji.** Not in copy, not in UI, not in alt text.
2. **No bright or light backgrounds.** The page is always near-black.
3. **No bouncy/springy motion.** Everything is slow, heavy, deliberate.
4. **No bluish-purple gradients.** Not the brand.
5. **No rounded corners > 6px** on any surface (badges/pills excepted).
6. **No ember/blood as button or UI chrome colour.** It's firelight in imagery, danger in status — nothing else.
7. **Don't recolour or crop the wordmark.** It was designed by Christophe Szpajdel; treat it as sacred.
8. **No Geist, Inter, Roboto, or Arial.** Only the four brand typefaces.
9. **No corporate copy.** No "unlock", "leverage", "supercharge", or marketing hype.
10. **No illustrated/cartoon imagery.** Photography and painterly art only, warm-ember-on-cold-teal palette, heavy grain.
11. **Never glorify darkness casually.** The band confronts evil from a position of faith and defiance. Copy must reflect that tension — not treat occult imagery as aesthetic decoration.
12. **Never use "I" as the band's voice.** The band is "we" or "The Nightspirit". Individual members have names.

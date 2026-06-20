@AGENTS.md
@SKILL.md

# Project context

The Nightspirit — melodic black metal band from Chihuahua, Mexico. Website frontend.
See `ARCHITECTS.md` for full architectural reference and current build status.

## Non-negotiable rules for every response

1. **Read `node_modules/next/dist/docs/` before writing any Next.js code** (Next.js 16 — breaking changes from training data).
2. **Follow the design system in `SKILL.md` exactly** — colors, fonts, spacing, effects, copy voice, hard rules.
3. **Never break the barrel export casing** — `app/components/index.tsx` imports with capital first letter (`./Button`, etc.). Component filenames on disk are lowercase (`button.tsx`). Keep both consistent (lowercase on disk, match the barrel).
4. **`page.tsx` is still boilerplate** — do not reference or copy it as a pattern.
5. **`lucide-react` is not yet installed** — add it before using it.

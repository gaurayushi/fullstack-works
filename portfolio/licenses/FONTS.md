# Fonts

| Font  | Source                                            | Usage                                                                 | License                                                              |
| ----- | -------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Inter | Google Fonts, loaded via `next/font/google`        | Site-wide body font (`app/layout.tsx`, exposed as `--font-body`)       | [SIL Open Font License 1.1](https://openfontlicense.org/)             |

`next/font/google` self-hosts the font files at build time (no runtime request to
Google), but the font itself is still distributed under its original license.

## Where it's wired up

- `app/layout.tsx` loads `Inter` and exposes it as the `--font-body` CSS variable.
- `app/globals.css` sets `body { font-family: var(--font-body), ... }`.
- `tailwind.config.ts` maps Tailwind's `font-sans` utility to the same
  `--font-body` variable, so any component using `font-sans` (e.g.
  `app/components/ui/Bentogrid.tsx`) renders in Inter instead of silently
  falling back to the browser's default system font stack.

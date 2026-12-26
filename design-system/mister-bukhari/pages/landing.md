# Landing page overrides

These rules override `../MASTER.md` for the one-page site. MASTER.md is the generic output of the
ui-ux-pro-max skill for "restaurant landing"; the values below replace it wherever the two differ,
because the page has to match the existing Mister Bukhari logo.

## Kept from MASTER
- Style: Vibrant & block-based (solid colour blocks, tilted shapes, large type, 48px+ section gaps).
- Motion: subtle (dial 3/10). Fade-up reveal of 14px over 0.5s, hover lifts of 150-300ms.
- Density: spacious (dial 3/10).
- Checklist: SVG icons only, 44px+ touch targets, visible focus ring, reduced-motion respected.

## Replaced
| Topic | MASTER | Landing page |
|---|---|---|
| Pattern | Funnel (3-step conversion) | Hero > Menu preview > Story > Locations > Order CTA > Footer |
| Primary | `#DC2626` | Crimson `#AE2620` (sampled from the logo) |
| Accent | `#A16207` | Orange `#FC7F03` (sampled from the logo) |
| Background | `#FEF2F2` pink-white | Warm cream `#FBF3E7` |
| Fonts | Playfair Display SC + Karla | Alfa Slab One (Latin display) + Lalezar (Arabic display) + IBM Plex Sans Arabic (body, both scripts), self-hosted |
| Motion library | GSAP ScrollTrigger | None: one IntersectionObserver directive (`v-reveal`) |

## Tokens (defined in `src/index.css`)
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#fbf3e7` | `#17100c` | Page |
| `--surface` | `#fffaf2` | `#221812` | Cards |
| `--sunken` | `#f3e5d0` | `#2e2018` | Placeholders, quiet bands |
| `--ink` | `#2b1a12` | `#f7ecdd` | Text |
| `--muted` | `#6b5244` | `#c2ac98` | Secondary text |
| `--line` | `#e6d3ba` | `#3f2d22` | Borders |
| `--brand` / `--on-brand` | `#ae2620` / white | `#c2372d` / white | Crimson fills |
| `--brand-ink` | `#ae2620` | `#ff9a3d` | Brand-coloured text and icons (orange leads on dark) |
| `--accent` / `--on-accent` | `#fc7f03` / `#2b1a12` | `#ff8f1f` / `#1d120c` | Orange fills |
| `--accent-ink` | `#c25e00` | `#ff9a3d` | Orange as large text |

Rules:
- Components use the tokens (Tailwind `bg-brand`, `text-ink`, ...), never raw hex. The two
  exceptions are the footer, which stays dark in both themes, and the cream plate `#fff7ea`
  that sits behind logos.
- Orange is a fill or large display text only; body-size orange text on cream fails contrast.
- The Nakhat Shawaya magenta appears only inside that brand's logo.
- No letter-spacing on Arabic text (it breaks the joins).
- Layout uses logical properties (`ps-`, `pe-`, `start-`, `end-`) so RTL needs no overrides.
- Theme switch: `.dark` on `<html>`; the new theme opens as a circle growing from the toggle button over the whole page (View Transitions API, 0.65s). Browsers without it get a 0.45s colour fade.

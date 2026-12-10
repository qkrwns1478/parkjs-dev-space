# ParkJS Dev Space — Design System

Source of truth for every page. Tokens live in `app/globals.css` (`@theme`), so use Tailwind classes such as `bg-surface`, `text-fg-muted`, `border-line`, `text-accent`. **Never use raw hex, `slate-*`, `white/xx` or `gray-*` classes in components.**

## Direction
Quiet, editorial engineering portfolio. Dark neutral canvas, one teal accent, mono type for metadata. Content (numbers, decisions, diagrams) is the visual interest, not decoration.

## Tokens
| Token | Use |
|---|---|
| `bg` | page background |
| `surface` / `surface-2` | cards / chips, hover fills |
| `line` / `line-strong` | hairline borders / interactive borders |
| `fg` / `fg-muted` / `fg-subtle` | headings / body / metadata (all ≥ 4.5:1) |
| `accent` `#00c2a9` (+ `accent-soft`, `on-accent`) | ONE highlight per view: period labels, key metrics, active states, focus ring, primary CTA |

## Type
- `font-sans` IBM Plex Sans KR: everything readable.
- `font-mono` JetBrains Mono: dates, indices (01, 02), labels, tech tags, wordmark.
- Scale: page h1 `text-4xl sm:text-5xl font-bold tracking-tight`; section h2 `text-2xl font-semibold`; h3 `text-lg font-semibold`; body `leading-7 text-fg-muted`; meta `font-mono text-xs text-fg-subtle`.
- Use `text-balance` on headings, `text-pretty` on paragraphs. Korean wraps by word (`word-break: keep-all` is global), so do not hand-split lines with `<br/>` or ResponsiveText.

## Layout
- Container: `mx-auto max-w-6xl px-5 sm:px-8` (case studies: `max-w-5xl`, via `DetailShell`).
- Vertical rhythm: sections `mt-16`/`py-20`+; blocks `space-y-10`; lists `space-y-2.5`.
- Radius: cards `rounded-xl`, controls `rounded-lg`/`rounded-md`.
- Bento grids allowed for overview pages (varied `col-span`).

## Components (app/components)
- `Button` — `variant="primary|secondary|ghost"`, `href`, `external`. Min height 44px.
- `TechTag`, `TechTagList` — mono chips with brand icon.
- `Figure` — zoomable image (diagrams/screenshots) with caption.
- `ImageModal` — accessible lightbox (Esc, focus return).
- `Detail.tsx` — `DetailShell`, `BackLink`, `DetailHeader`, `ExternalAnchor`, `MetaGrid`, `Section` (mono index), `Block`, `Bullets`, `CaseSteps` (Problem → Solution → Result), `Stat`/`StatGrid`, `DataTable`, `Code`.

## Motion
Subtle only. `.rise` class for page entrance (8px, 500ms). framer-motion reveals: opacity + y ≤ 12px, 300–400ms, `once: true`. No infinite/looping animation, no bounce/pulse/ping, no hover scale on cards > 1.01. Reduced motion is handled globally.

## Rules
- No decorative blobs, particles, glows, gradient text, emoji, `▶` bullets.
- No info shown only on hover (touch users). Cards must be fully readable without hover.
- Every interactive element: visible focus (global `:focus-visible`), `cursor-pointer`, ≥ 44px target.
- External links use `ExternalAnchor` or `ArrowUpRight` icon, never `↗` text.
- No `isHydrated` null-render gates. Prefer Server Components; add `"use client"` only where state/motion is needed.
- Avoid secondary labels/descriptions that layout already explains (project rule).

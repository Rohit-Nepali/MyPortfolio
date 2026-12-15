---
name: portfolio-visual-system
description: Preserve and extend the personal portfolio's washi-paper, sumi-e, editorial typography, SVG landscape, and responsive visual system. Use for visual design, layout, styling, illustration, Tailwind tokens, and artwork changes.
---

# Portfolio Visual System

## Use this skill when

- Editing Tailwind tokens, global CSS, responsive layout, typography, color, spacing, or SVG artwork.
- Adding or refining a section, project presentation, or landscape scene.
- Resolving visual regressions across desktop, tablet, or mobile.

## Workflow

1. Read `tailwind.config.ts`, `src/app/globals.css`, and the relevant component or scene.
2. Identify the existing token, spacing, typography, and depth-layer patterns before adding values.
3. Preserve the warm washi-paper palette and restrained ink-and-pine visual language.
4. Keep each scene's illustration geometry in its own local SVG viewBox; preserve the former global composition by applying the scene's documented Y-origin translation and preserve depth order.
5. Use existing semantic tokens and responsive utilities; add a token only when repeated use requires it.
6. Verify text wrapping, clipping, horizontal overflow, contrast, and artwork positioning at mobile, tablet, and desktop widths.

## Rules

- Do not introduce generic cards, disconnected backgrounds, gradients, glossy effects, or unrelated icon systems.
- Do not replace the illustrated landscape with a conventional hero or section grid.
- Keep decorative SVGs `aria-hidden` and non-interactive unless they convey meaningful content.
- Keep meaningful artwork grouped by depth and name groups clearly.
- Each scene owns its section component, landscape component, and responsive stylesheet in `src/components/home/scenes/<scene>/`.
- Shared SVG filters and gradients belong in `src/components/home/shared/`; do not duplicate SVG definition IDs inside each scene.
- Preserve the current `viewBox`, `preserveAspectRatio` behavior, and responsive scene scaling unless the task explicitly changes it.
- Prefer `next/image` for raster project artwork and provide meaningful `alt` text.
- Maintain visible focus and accessible contrast; decorative styling cannot override usability.
- Avoid fixed dimensions that cause clipping on narrow screens.

## Verification

Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`. Inspect the affected viewport sizes and confirm no horizontal overflow, broken SVG layering, clipped copy, or unintended section-height changes.

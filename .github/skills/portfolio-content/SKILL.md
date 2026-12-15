---
name: portfolio-content
description: Add or update typed personal portfolio sections, project metadata, copy, links, and image descriptions without changing the established design or interaction model. Use for portfolio content, project entries, metadata, and contact details.
---

# Portfolio Content

## Use this skill when

- Editing identity, introduction, about copy, project descriptions, technologies, links, or contact details.
- Adding or removing a project or portfolio milestone.
- Updating page metadata or accessible image descriptions.
- Checking consistency across data, UI, navigation, and public assets.

## Workflow

1. Read `src/data/journey.ts`, `src/types/journey.ts`, the relevant section component, and `src/app/layout.tsx`.
2. Confirm the requested facts from the user or repository; do not invent experience, metrics, technologies, or links.
3. Update the typed data source first and let components render it.
4. Keep IDs stable and ensure navigation, anchors, keys, and asset paths remain synchronized.
5. Update metadata and accessible descriptions when the user-facing meaning changes.
6. Check copy for clarity, specificity, tone, and consistent capitalization.

## Rules

- Keep content separate from presentation.
- Use explicit domain types and maintain readonly collections where appropriate.
- Describe outcomes and responsibilities concretely without unsupported claims.
- Keep project descriptions concise and explain the problem, product value, and relevant technology.
- Do not add placeholder links, invented projects, or fabricated achievement metrics.
- Preserve the calm, editorial tone and avoid promotional clichés.
- Every project illustration needs meaningful alternative text; decorative images should be hidden appropriately.
- A new milestone requires synchronized section data, an anchor, a heading, a scene or visual treatment, and navigation behavior.
- External links must use safe link attributes where applicable.

## Verification

Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`. Confirm all IDs, anchors, links, asset paths, metadata, and displayed copy match. Inspect the affected desktop and mobile layouts for overflow or awkward wrapping.

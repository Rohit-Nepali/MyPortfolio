# Personal Portfolio Agent Guide

## Purpose

This repository is a single-page, continuous Japanese sumi-e / emakimono portfolio journey for Rohit Nepali. The experience should feel like a calm illustrated scroll rather than a collection of conventional website sections.

Read [docs/PRD.md](docs/PRD.md) before changing product scope or user-facing behavior. Use the repository skills when a task matches their area:

- [.github/skills/portfolio-visual-system/SKILL.md](.github/skills/portfolio-visual-system/SKILL.md)
- [.github/skills/journey-experience/SKILL.md](.github/skills/journey-experience/SKILL.md)
- [.github/skills/portfolio-content/SKILL.md](.github/skills/portfolio-content/SKILL.md)

## Repository map

- `src/app` — App Router entry points, metadata, and global styles.
- `src/components/home` — journey canvas/controller shell and project presentation.
- `src/components/home/scenes/<scene>` — section-owned content, local SVG landscape, and responsive CSS for Home, About, Projects, and Contact.
- `src/components/home/shared` — shared SVG definitions/resources only.
- `src/components/layout` — cinematic viewport and loading shell.
- `src/components/cursor` — optional decorative cursor code; keep disabled unless explicitly requested.
- `src/data` — typed portfolio content and landscape path data.
- `src/hooks` — browser-only journey lifecycle and animation coordination.
- `src/types` — shared domain types.
- `public/illustrations` — project illustrations.
- `public/images/projects` — project artwork and logos.
- `tailwind.config.ts` — design tokens for color, spacing, typography, and motion.

## Working principles

1. Understand the request and identify every affected surface before editing.
2. Preserve the existing product concept and visual continuity.
3. Keep content in `src/data`, presentation in components, and browser lifecycle code in hooks.
4. Prefer small, focused changes over broad redesigns.
5. Preserve or improve accessibility, responsive behavior, and reduced-motion support.
6. Validate behavior with the smallest relevant checks, then run the full project checks when appropriate.

## Architecture and boundaries

- Keep server components by default.
- Use `JourneyExperience` as the client boundary for browser APIs.
- Keep `useJourneyExperience` responsible for Lenis, GSAP/ScrollTrigger, milestone state, navigation, and cleanup.
- Give each scene its own local SVG viewBox and section-sized artwork viewport; preserve the original illustration geometry and meaningful depth groups while translating artwork from the former journey-wide coordinate space.
- Keep scene layout, responsive styling, and artwork inside that scene's ownership folder. Shared code is limited to reusable infrastructure and SVG resources.
- Keep each section semantically identifiable with a stable anchor and heading.
- Keep portfolio copy and project metadata typed in `src/data/journey.ts`.
- Avoid `dangerouslySetInnerHTML`, imperative DOM state mutations, HTML-string replacement, and ad hoc DOM queries for React-controlled UI.
- Do not introduce a routing-based portfolio or generic card/grid layout without an explicit product decision.

## Design and interaction requirements

- Preserve the warm washi-paper palette, ink-like illustration style, editorial typography, and continuous landscape.
- Use existing Tailwind tokens instead of introducing matching-but-inconsistent values.
- Preserve responsive scene sizing, scene-scoped parallax, section reveals, and active milestone state.
- Keep Lenis and GSAP/ScrollTrigger synchronized, including refresh behavior after responsive changes.
- The journey controller coordinates scene lifecycle and navigation; it must not own scene-specific responsive layout or artwork geometry.
- Preserve keyboard scrolling, navigation focus treatment, `aria-current`, semantic landmarks, and reduced-motion behavior.
- Do not add disconnected section backgrounds, generic navigation markers, decorative controls, or unrequested motion.
- Do not enable the custom cursor by default; it must not interfere with keyboard or touch use.

## TypeScript and component standards

- Keep strict TypeScript and explicit domain types.
- Use stable IDs as React keys.
- Keep components focused and avoid wrappers for one-off markup.
- Prefer semantic HTML and accessible labels over ARIA when native elements are sufficient.
- Use `next/image` for raster assets and provide meaningful alternative text.
- Clean up listeners, animation contexts, request animation frames, media-query listeners, and Lenis instances.
- Handle missing targets and invalid content explicitly; do not silently hide failures.

## Verification

Run from `personal-portfolio`:

```bash
pnpm typecheck
pnpm lint
pnpm build
```

For UI changes, also verify:

- desktop, tablet, and mobile layouts;
- no horizontal overflow or clipped text;
- milestone navigation and active state;
- smooth scrolling and scroll progress;
- scene-scoped parallax and section reveals;
- keyboard navigation and focus visibility;
- reduced-motion behavior;
- loading, image, and SVG rendering.

Do not claim a UI change is complete without checking the affected viewport sizes and interaction paths.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

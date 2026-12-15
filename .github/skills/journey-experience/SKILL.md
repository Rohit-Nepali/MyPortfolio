---
name: journey-experience
description: Modify and verify the personal portfolio's continuous scroll journey, Lenis smooth scrolling, GSAP and ScrollTrigger animations, milestone navigation, keyboard controls, responsive behavior, and cleanup. Use for interaction, animation, navigation, and lifecycle changes.
---

# Journey Experience

## Use this skill when

- Changing `useJourneyExperience`, `JourneyExperience`, `JourneyHeader`, the cinematic viewport, scroll progress, navigation, or scroll-linked effects.
- Adding animation, parallax, trail behavior, responsive breakpoint behavior, or keyboard controls.
- Investigating scroll, lifecycle, cleanup, reduced-motion, or viewport issues.

## Workflow

1. Read `src/hooks/useJourneyExperience.ts`, `src/components/layout/LetterboxFrame.tsx`, `src/data/journey.ts`, and the affected component.
2. Trace the scrollport, root, target anchors, Lenis instance, GSAP context, and ScrollTrigger lifecycle.
3. Preserve the current ownership boundary: browser lifecycle stays in the client experience hook or component.
4. Implement the smallest change that keeps scroll, animation, state, and responsive behavior synchronized. Discover sections through `[data-journey-scene]`; scope parallax to the owning scene.
5. Exercise navigation, direct anchors, keyboard scrolling, resize/breakpoint changes, and unmount cleanup.
6. Verify reduced-motion behavior and ensure animation does not hide essential content.

## Rules

- Keep Lenis and GSAP/ScrollTrigger coordinated; use the cinematic scrollport as the scroller.
- Use `gsap.context` for scoped animations and revert it during cleanup.
- Remove every listener, ticker callback, animation, media-query listener, request animation frame, and Lenis instance on teardown.
- Preserve active milestone calculation and `aria-current`.
- Preserve keyboard handling for arrows, Page Up/Down, Home, End, and Space without intercepting modified keys or unrelated controls.
- Keep navigation targets stable and synchronized with `portfolioSections`.
- The hook coordinates scene milestones and animation lifecycle only; scene-specific layout and responsive artwork stay in the owning scene folder.
- Do not use imperative DOM mutations for React-controlled state.
- Do not add motion that is essential to understanding content.
- Respect `prefers-reduced-motion: reduce`; static content must remain fully usable.
- Avoid assumptions about document scrolling because the experience scrolls inside the cinematic viewport.

## Verification

Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`. Test all milestones, direct anchor navigation, keyboard scrolling, resize transitions, reduced motion, and repeated mount/unmount behavior. Check for stale triggers, detached listeners, and incorrect active states.

# Section-Owned Journey Architecture — Implementation Plan

## Goal

Refactor the portfolio so Home, About, Projects, and Contact each own their section content, landscape artwork, and responsive styling. Keep the existing single-page cinematic journey and its shared scrolling/navigation infrastructure. Do not add packages or dependencies.

## Architectural rules

1. **Section ownership:** each scene folder owns its section component, SVG landscape component, and responsive stylesheet.
2. **Shared infrastructure only:** `JourneyExperience` and `useJourneyExperience` own the scrollport integration, Lenis lifecycle, GSAP/ScrollTrigger coordination, keyboard scrolling, active milestone state, and navigation. They must not own scene-specific layout or artwork rules.
3. **Explicit scene contract:** each section exposes a stable anchor ID and scene marker; the shared controller discovers these markers instead of relying on a duplicated section list for DOM lookup.
4. **Independent responsive artwork:** each scene SVG is positioned and sized relative to its own section, with a scene-local viewBox and preserveAspectRatio behavior. No scene SVG should stretch across the entire 4500px journey canvas.
5. **Shared SVG resources:** reusable filters/gradients remain in one shared SVG definitions layer, outside individual scene content. Scene artwork may reference those shared definitions.
6. **Continuous journey:** sections remain in one vertical scroll flow. The visual transitions are composed at section boundaries, with selected edge artwork allowed to overlap adjacent sections intentionally.
7. **Accessibility and resilience:** semantic sections, decorative SVGs hidden from assistive technology, keyboard navigation, visible focus, no horizontal overflow, and reduced-motion behavior remain requirements.

## Target structure

```text
src/components/home/
  JourneyExperience.tsx
  JourneyCanvas.tsx
  JourneyHeader.tsx
  shared/
    LandscapeDefs.tsx
    SharedLandscapeResources.tsx
  scenes/
    home/
      HomeSection.tsx
      HomeLandscape.tsx
      home.css
    about/
      AboutSection.tsx
      AboutLandscape.tsx
      about.css
    projects/
      ProjectsSection.tsx
      ProjectsLandscape.tsx
      projects.css
    contact/
      ContactSection.tsx
      ContactLandscape.tsx
      contact.css
  ProjectDestination.tsx
```

The existing scene files will be moved/refactored into these ownership folders. Shared visual definitions remain shared because they are resources, not scene-specific composition.

## Step-by-step implementation

### Phase 1 — Establish scene boundaries
- Inspect current section content, intrinsic layout, SVG path coordinate ranges, and responsive overrides.
- Give each section a predictable local layout context (`position: relative; isolation: isolate`) so its decorative SVG is anchored to that section rather than the full journey canvas.
- Define a scene-level data contract for anchor ID, label, and optional scene metadata.
- Keep existing anchor IDs (`home`, `about`, `my-work`, `contact-me`) so links and navigation remain compatible.

### Phase 2 — Make artwork section-owned
- Move each scene SVG beside its section component.
- Convert each SVG from the shared 1440 × 4500 canvas to a local coordinate viewport by translating its existing artwork from the original journey coordinates into a scene-local coordinate space.
- Preserve path shapes, depth order, IDs where still meaningful, and existing shared filter/gradient references.
- Set each SVG to fill only its owning section. Use intentional overlap only for boundary transitions.
- Keep shared SVG definitions in a single shared resource component to avoid duplicating filter IDs.

### Phase 3 — Move responsive styling into scene folders
- Split the existing `section-responsive.css` rules into `home.css`, `about.css`, `projects.css`, and `contact.css`.
- Move section-specific breakpoints and typography/layout adjustments into the owning scene stylesheet.
- Keep truly global shell, typography tokens, and navigation rules in `globals.css`.
- Remove obsolete child-position selectors and the monolithic section stylesheet import once all rules are migrated.

### Phase 4 — Simplify the journey canvas
- Remove the full-height global landscape layer.
- Render the four section components in journey order.
- Let section content determine natural height where possible; use scene-specific minimum heights only where the composition requires them.
- Preserve project data and project destination components without changing their content.

### Phase 5 — Reconcile animation and navigation
- Update the journey controller to discover `[data-journey-scene]` sections.
- Keep active milestone tracking, keyboard scrolling, and anchor navigation working with the existing IDs.
- Scope parallax layers to their owning scene and calculate travel relative to that scene, not the whole canvas.
- Remove the dormant continuous trail animation if the trail is not part of the section-owned visual direction; do not retain a controller query for an element that is not rendered.
- Ensure Lenis and GSAP cleanup remains complete.
- When reduced motion is enabled, use native/immediate scrolling and skip smooth-scroll and reveal/parallax animations.

### Phase 6 — Validate
- Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`.
- Inspect desktop, tablet, and mobile layouts for section sizing, SVG crop/scaling, boundary transitions, and horizontal overflow.
- Verify pointer, touch, keyboard navigation, active milestone state, and reduced-motion behavior.
- Compare the result against the PRD: continuous single-page journey, four milestones, warm washi/ink visual language, accessibility, and no added dependencies.

## Known migration risks and handling

- **Artwork currently uses global Y coordinates:** localizing the artwork requires translating the scene's path groups; simply changing the SVG viewBox would crop or misplace the drawing.
- **Some artwork intentionally spans scene boundaries:** boundary elements must be assigned to one owner and allowed to overlap adjacent sections, rather than duplicated.
- **Shared SVG filters:** keep definitions in one shared resource layer and verify references in the browser.
- **Dynamic Projects height:** Projects should be content-driven; its background artwork must cover the actual section height without depending on a fixed 4500px SVG.
- **Existing mobile CSS:** the current mobile path and preserveAspectRatio mutation are coupled to the giant canvas. Replace them with local responsive viewBoxes/layout, not another global mutation.
- **Runtime visual validation:** static source inspection and build checks cannot prove the final composition. Browser visual checks are required before calling the migration complete.

## Completion criteria

- Each scene folder contains its section component, landscape SVG component, and CSS.
- Scene SVGs are anchored to and sized by their own section.
- No scene artwork SVG uses the full 1440 × 4500 viewport as a full-page overlay.
- The shared controller coordinates scenes but does not control their internal responsive layout.
- Existing content, links, navigation, and single-page journey remain intact.
- No new dependencies are added.
- Typecheck, lint, and build pass; responsive and accessibility checks are recorded.

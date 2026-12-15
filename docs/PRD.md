# Personal Portfolio Product Requirements

## Product summary

The personal portfolio presents Rohit Nepali as a software engineer through a single continuous, illustrated journey. It should communicate credibility quickly, showcase selected work with substance, and provide a clear path to contact without interrupting the visual narrative.

## Users and goals

### Primary users

- Recruiters and hiring managers evaluating technical fit, product thinking, and communication.
- Product teams and collaborators assessing experience, craft, and relevance.
- Developers and peers exploring the work and implementation approach.

### User goals

- Understand who Rohit is and what he builds within the first screen.
- Explore a concise set of meaningful projects and their technologies.
- Move through the portfolio without losing orientation.
- Reach an appropriate contact channel quickly.
- Use the experience comfortably on desktop, tablet, mobile, keyboard, and reduced-motion setups.

## Product principles

- **Narrative over navigation:** the journey is the product; navigation supports it.
- **Calm confidence:** the visual language should feel intentional, warm, and restrained.
- **Evidence over claims:** project descriptions should explain the problem, contribution, and value.
- **Progressive disclosure:** reveal details through the scroll without hiding essential information.
- **Accessible by default:** motion, contrast, semantics, and input methods are first-class requirements.
- **Maintainable craft:** content, presentation, animation, and artwork remain independently manageable.

## Current experience

The portfolio has four milestones:

1. **Home:** identity, role, concise value proposition, and entry into the work.
2. **About:** engineering philosophy, plus core capabilities.
3. **My Work:** three selected project destinations with descriptions, focus areas, technology stacks, and illustrations.
4. **Contact:** email, GitHub, and a return-to-top action.

The journey uses a fixed cinematic viewport, section-owned responsive SVG landscapes, scene-scoped parallax, smooth scrolling, milestone navigation, and responsive layouts.

## Functional requirements

### Content and information architecture

- The page must present identity, role, overview, selected work, and contact information.
- Project entries must include a stable ID, name, category, focus, description, stack, illustration, and accessible image text.
- Section IDs and navigation labels must remain synchronized through the typed content model.
- Project and section copy must be editable without changing component structure.

### Navigation and journey behavior

- Users must be able to navigate directly to every portfolio milestone.
- The active milestone must reflect the user's scroll position.
- Navigation must support pointer, touch, and keyboard interaction.
- In-page navigation must preserve predictable browser anchor behavior and visible focus.
- The experience must retain orientation on narrow screens where the navigation may scroll horizontally.
- Scroll controls must work with the cinematic viewport rather than the document viewport.

### Visual and motion behavior

- The experience must preserve the warm washi-paper palette, editorial typography, and layered ink landscape.
- Each scene owns a responsive, section-sized SVG with a local coordinate system; preserve the established illustration geometry, depth ordering, and continuous visual composition across scene boundaries.
- Desktop, tablet, and mobile layouts must have intentional responsive canvas and parallax profiles.
- Scroll-linked effects must remain synchronized with Lenis and GSAP/ScrollTrigger, with parallax scoped to the scene that owns each artwork layer.
- Users with reduced-motion preferences must receive non-animated or substantially reduced behavior.
- Decorative motion must not make content unreadable or obstruct interaction.

### Accessibility and quality

- The page must use semantic landmarks, headings, links, and accessible labels.
- Active navigation must expose `aria-current`.
- Interactive controls must have visible focus states and usable target sizes.
- Images and decorative SVGs must have appropriate alternative text or hidden treatment.
- Content must remain readable without animation.
- The page must not introduce horizontal overflow at supported viewport sizes.
- Browser APIs and animation resources must be cleaned up when the experience unmounts or changes.

## Non-goals

- A multi-route site, CMS, authentication, or user accounts.
- A generic portfolio template, large card grid, or disconnected page sections.
- A content-management dashboard or backend integration.
- A custom cursor as a required interaction.
- Additional project data or copy without verified source information.
- A redesign that removes the continuous illustrated journey.

## Success criteria

- A first-time visitor can identify the owner's role and main value proposition immediately.
- A visitor can reach all four milestones and understand their current location.
- Every project communicates its purpose, contribution, and technology without requiring external context.
- The portfolio is usable on desktop, tablet, and mobile with no horizontal overflow.
- Keyboard, focus, and reduced-motion behavior remain intact.
- `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass.
- Visual and interaction changes preserve the established design language rather than introducing a separate style.

## Constraints

- Next.js App Router, React, strict TypeScript, Tailwind CSS, GSAP, ScrollTrigger, and Lenis.
- Static portfolio content; no backend is required.
- Existing public assets should be reused where possible.
- Changes must remain compatible with the current single-page architecture.

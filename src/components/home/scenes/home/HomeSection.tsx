import { HomeLandscape } from './HomeLandscape';

export function HomeSection() {
  return (
    <section
      data-journey-scene="home"
      id="home"
      className="journey-scene journey-scene--home relative isolate flex min-h-[900px] items-start gap-gutter-xl px-page-margin pt-32"
      aria-labelledby="home-title"
    >
      <HomeLandscape />
      <div className="relative z-10 flex shrink-0 flex-col items-center gap-gutter-md">
        <span className="font-headline text-[16px] uppercase tracking-[0.18em] text-light-on-surface vertical-inscription">
          Portfolio
        </span>
        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-journey-teal font-headline text-label-md tracking-wider text-journey-teal"
        >
          RN
        </span>
      </div>
      <div className="relative z-10 flex max-w-md min-w-0 flex-col gap-gutter-sm pt-gutter-sm">
        <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-on-surface-variant">
          Software Engineer
        </span>
        <h1 id="home-title" data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-surface">
          Rohit Nepali
        </h1>
        <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          Crafting calm, resilient web and mobile systems with thoughtful product design and dependable engineering.
        </p>
        <a
          href="#my-work"
          className="mt-gutter-sm w-fit border-b border-journey-teal pb-1 font-label text-label-md uppercase tracking-wider text-journey-teal transition-colors hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-journey-teal"
        >
          Explore selected work <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

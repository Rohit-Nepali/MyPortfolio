import { AboutLandscape } from './AboutLandscape';

export function AboutSection() {
  return (
    <section
      data-journey-scene="about"
      id="about"
      className="journey-scene journey-scene--about relative isolate flex min-h-[850px] justify-end px-page-margin"
      aria-labelledby="about-title"
    >
      <AboutLandscape />
      <div className="relative z-10 flex max-w-lg min-w-0 items-start gap-gutter-xl lg:mr-20">
        <span aria-hidden="true" className="shrink-0 pt-0.5 font-display text-[28px] leading-none text-light-on-surface opacity-75">
          02
        </span>
        <div className="flex min-w-0 flex-col gap-gutter-md pt-gutter-xs">
          <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-on-surface-variant">
            About
          </span>
          <h2 id="about-title" data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-surface">
            Building with quiet intent
          </h2>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            I design and engineer full-stack web and mobile products—turning complex workflows into clear, dependable software across TypeScript, React, Node.js, and modern cloud systems.
          </p>
          <p className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant">
            Full-Stack · Product Architecture · UI Craft
          </p>
        </div>
      </div>
    </section>
  );
}

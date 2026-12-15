import { ContactLandscape } from './ContactLandscape';

export function ContactSection() {
  return (
    <section
      data-journey-scene="contact"
      id="contact-me"
      className="journey-scene journey-scene--contact relative isolate flex min-h-[1600px] flex-col gap-section px-page-margin pb-24"
      aria-labelledby="contact-title"
    >
      <ContactLandscape />
      <div className="relative z-10 flex max-w-xl min-w-0 items-start gap-gutter-xl">
        <span aria-hidden="true" className="shrink-0 pt-0.5 font-display text-[28px] leading-none text-light-on-surface opacity-75">
          04
        </span>
        <div className="flex min-w-0 flex-col gap-gutter-md">
          <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-on-surface-variant">
            Contact
          </span>
          <h2 id="contact-title" data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-surface">
            Let’s build something lasting
          </h2>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Open to software engineering roles, thoughtful product collaborations, and quiet conversations about craft.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <a
              href="mailto:rohit63.c@gmail.com"
              className="group inline-flex w-fit items-center gap-gutter-sm text-light-on-surface transition-colors hover:text-journey-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-journey-teal"
            >
              <svg className="h-[18px] w-[18px] shrink-0 text-light-on-surface-variant group-hover:text-journey-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span data-design-text-token="headline-md" className="break-all border-b border-light-outline-variant pb-0.5 font-headline text-headline-md group-hover:border-journey-teal">
                rohit63.c@gmail.com
              </span>
            </a>
            <a
              href="https://github.com/Rohit-Nepali"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-gutter-sm text-light-on-surface-variant transition-colors hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-journey-teal"
            >
              <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14" />
              </svg>
              <span className="border-b border-transparent pb-0.5 font-label text-label-md uppercase tracking-wider group-hover:border-light-outline">
                github.com/Rohit-Nepali
              </span>
              <svg className="h-[14px] w-[14px] shrink-0 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <footer className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline-variant/50 pt-section text-light-on-surface-variant">
        <span className="font-label text-label-md uppercase">Rohit Nepali · Portfolio</span>
        <a href="#home" className="font-label text-label-md uppercase transition-colors hover:text-light-on-surface">
          Return to top
        </a>
      </footer>
    </section>
  );
}

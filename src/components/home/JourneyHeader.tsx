import { portfolioSections } from '@/data/journey';

type JourneyHeaderProps = {
  activeIndex: number;
  isVisible: boolean;
  onNavigate: (anchorId: string) => void;
};

export function JourneyHeader({
  activeIndex,
  isVisible,
  onNavigate,
}: JourneyHeaderProps) {
  return (
    <header
      aria-hidden={!isVisible}
      inert={!isVisible}
      className={`journey-header absolute top-0 left-0 right-0 z-30 w-full px-page-margin pt-gutter-lg pb-gutter-sm flex items-center justify-between pointer-events-none ${
        isVisible ? '' : 'is-hidden'
      }`}
    >
      <nav aria-label="Portfolio sections" className="journey-nav pointer-events-auto flex items-center gap-gutter-xl">
        {portfolioSections.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.anchorId}`}
            aria-current={index === activeIndex ? 'location' : undefined}
            className={`nav-milestone inline-flex items-center transition-colors duration-control-hover ${
              index === activeIndex ? 'is-active text-light-on-surface' : 'text-light-on-surface-variant'
            }`}
            data-target={section.id}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(section.anchorId);
            }}
          >
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase">
              {section.navigationLabel}
            </span>
          </a>
        ))}
      </nav>
    </header>
  );
}

'use client';

import type { ReactNode } from 'react';
import { useCinematicViewport } from '@/components/layout/LetterboxFrame';
import { useJourneyExperience } from '@/hooks/useJourneyExperience';
import { JourneyHeader } from './JourneyHeader';

type JourneyExperienceProps = {
  children: ReactNode;
};

export function JourneyExperience({ children }: JourneyExperienceProps) {
  const { scrollportRef, isReady } = useCinematicViewport();
  const {
    rootRef,
    activeIndex,
    isNavbarVisible,
    navigateTo,
  } = useJourneyExperience(scrollportRef, isReady);

  return (
    <main ref={rootRef} className="journey-experience">
      <div className="journey-header-anchor">
        <JourneyHeader
          activeIndex={activeIndex}
          isVisible={isNavbarVisible}
          onNavigate={navigateTo}
        />
      </div>
      {children}
    </main>
  );
}

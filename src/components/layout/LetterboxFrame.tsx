'use client';

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { ReactNode, RefObject, TransitionEvent as ReactTransitionEvent } from 'react';
import { Loader } from './Loader';
import type { LoaderPlacement } from './Loader';

type CinematicViewportContextValue = {
  scrollportRef: RefObject<HTMLDivElement | null>;
  isReady: boolean;
};

const CinematicViewportContext = createContext<CinematicViewportContextValue | null>(null);

export function useCinematicViewport() {
  const context = useContext(CinematicViewportContext);
  if (!context) {
    throw new Error('useCinematicViewport must be used inside LetterboxFrame.');
  }
  return context;
}

type LetterboxFrameProps = {
  children: ReactNode;
  loaderPlacement: LoaderPlacement;
};

export function LetterboxFrame({ children, loaderPlacement }: LetterboxFrameProps) {
  const scrollportRef = useRef<HTMLDivElement>(null);
  const completedFramesRef = useRef(new Set<HTMLDivElement>());
  const [isReady, setIsReady] = useState(false);
  const [hasLoaderCompleted, setHasLoaderCompleted] = useState(false);
  const handleLoaderComplete = useCallback(() => setHasLoaderCompleted(true), []);

  useEffect(() => {
    if (!hasLoaderCompleted) return;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const readinessFrame = window.requestAnimationFrame(() => setIsReady(true));
    return () => window.cancelAnimationFrame(readinessFrame);
  }, [hasLoaderCompleted]);

  const handleFrameTransitionEnd = useCallback((event: ReactTransitionEvent<HTMLDivElement>) => {
    if (event.propertyName !== 'height') return;

    completedFramesRef.current.add(event.currentTarget);
    if (completedFramesRef.current.size === 2) {
      setIsReady(true);
    }
  }, []);

  return (
    <CinematicViewportContext.Provider value={{ scrollportRef, isReady }}>
      <div
        className="cinematic-shell"
        data-opening={hasLoaderCompleted ? 'false' : 'true'}
      >
        <div
          className="cinematic-shell__frame cinematic-shell__frame--top"
          aria-hidden="true"
          onTransitionEnd={handleFrameTransitionEnd}
        />
        <div
          ref={scrollportRef}
          className="cinematic-shell__viewport"
          data-cinematic-viewport
          role="region"
          aria-label="Portfolio content"
          tabIndex={0}
          style={loaderPlacement === 'inside' ? { position: 'relative' } : undefined}
        >
          {children}
          <Loader placement={loaderPlacement} onComplete={handleLoaderComplete} />
        </div>
        <div
          className="cinematic-shell__frame cinematic-shell__frame--bottom"
          aria-hidden="true"
          onTransitionEnd={handleFrameTransitionEnd}
        />
      </div>
    </CinematicViewportContext.Provider>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { portfolioSections } from '@/data/journey';

gsap.registerPlugin(ScrollTrigger);

export function useJourneyExperience(
  scrollportRef: RefObject<HTMLDivElement | null>,
  isViewportReady: boolean,
) {
  const rootRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotionRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const navbarVisibleRef = useRef(true);

  const navigateTo = useCallback((anchorId: string) => {
    const target = rootRef.current?.querySelector<HTMLElement>(`#${anchorId}`);
    if (!target) return;

    const reducedMotion = reducedMotionRef.current;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -72,
        duration: reducedMotion ? 0 : 1.35,
        immediate: reducedMotion,
      });
      return;
    }

    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const scrollport = scrollportRef.current;
    if (!isViewportReady || !root || !scrollport) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reducedMotion = reducedMotionQuery.matches;
    reducedMotionRef.current = reducedMotion;

    const sceneSections = Array.from(
      root.querySelectorAll<HTMLElement>('[data-journey-scene]'),
    );
    const anchors = portfolioSections.map((section) =>
      sceneSections.find((scene) => scene.id === section.anchorId) ?? null,
    );

    const lenis = new Lenis({
      wrapper: scrollport,
      content: root,
      eventsTarget: scrollport,
      autoRaf: false,
      duration: reducedMotion ? 0 : 1.1,
      smoothWheel: !reducedMotion,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let frame = 0;
    let animationContext: gsap.Context | undefined;

    const updateScrollTrigger = () => ScrollTrigger.update();
    const raf = (time: number) => lenis.raf(time * 1000);

    const handleScrollportKeyDown = (event: KeyboardEvent) => {
      if (
        event.target !== scrollport ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }

      const pageDistance = scrollport.clientHeight * 0.9;
      const maxScroll = Math.max(0, scrollport.scrollHeight - scrollport.clientHeight);
      let targetScroll: number | undefined;

      switch (event.key) {
        case 'ArrowDown':
          targetScroll = lenis.targetScroll + 40;
          break;
        case 'ArrowUp':
          targetScroll = lenis.targetScroll - 40;
          break;
        case 'PageDown':
          targetScroll = lenis.targetScroll + pageDistance;
          break;
        case 'PageUp':
          targetScroll = lenis.targetScroll - pageDistance;
          break;
        case 'Home':
          targetScroll = 0;
          break;
        case 'End':
          targetScroll = maxScroll;
          break;
        case ' ':
          targetScroll = lenis.targetScroll + (event.shiftKey ? -pageDistance : pageDistance);
          break;
        default:
          if (event.code === 'Space') {
            targetScroll = lenis.targetScroll + (event.shiftKey ? -pageDistance : pageDistance);
          }
      }

      if (targetScroll === undefined) return;

      event.preventDefault();
      lenis.scrollTo(Math.min(maxScroll, Math.max(0, targetScroll)), {
        immediate: reducedMotion,
        duration: reducedMotion ? 0 : undefined,
      });
    };

    const updateJourneyState = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollTop = scrollport.scrollTop;
        const triggerY = scrollTop + scrollport.clientHeight * 0.35;
        const scrollportTop = scrollport.getBoundingClientRect().top;
        let nextActiveIndex = 0;
        const nextNavbarVisible = scrollTop <= 1;

        anchors.forEach((anchor, index) => {
          const anchorTop = anchor
            ? anchor.getBoundingClientRect().top - scrollportTop + scrollTop
            : Number.POSITIVE_INFINITY;
          if (anchorTop <= triggerY) nextActiveIndex = index;
        });

        if (navbarVisibleRef.current !== nextNavbarVisible) {
          navbarVisibleRef.current = nextNavbarVisible;
          setIsNavbarVisible(nextNavbarVisible);
        }
        setActiveIndex((current) => (current === nextActiveIndex ? current : nextActiveIndex));
      });
    };

    lenis.on('scroll', updateScrollTrigger);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    scrollport.addEventListener('scroll', updateJourneyState, { passive: true });
    scrollport.addEventListener('keydown', handleScrollportKeyDown);
    updateJourneyState();

    if (!reducedMotion) {
      animationContext = gsap.context(() => {
        sceneSections.forEach((scene) => {
          const layers = Array.from(
            scene.querySelectorAll<SVGGElement>('[data-parallax-speed]'),
          );

          layers.forEach((layer) => {
            const speed = Number(layer.dataset.parallaxSpeed ?? 0);
            if (!Number.isFinite(speed) || speed === 0) return;

            gsap.to(layer, {
              y: () => -Math.min(220, scene.clientHeight * speed * 1.5),
              ease: 'none',
              scrollTrigger: {
                trigger: scene,
                scroller: scrollport,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            });
          });

          gsap.fromTo(
            scene.querySelectorAll<HTMLElement>('h1, h2, h3, p, a'),
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: scene,
                scroller: scrollport,
                start: 'top 78%',
                once: true,
              },
            },
          );
        });
      }, root);

      ScrollTrigger.refresh();
    }

    return () => {
      cancelAnimationFrame(frame);
      scrollport.removeEventListener('scroll', updateJourneyState);
      scrollport.removeEventListener('keydown', handleScrollportKeyDown);
      animationContext?.revert();
      gsap.ticker.remove(raf);
      lenis.off('scroll', updateScrollTrigger);
      lenis.destroy();
      lenisRef.current = null;
      reducedMotionRef.current = false;
      ScrollTrigger.refresh();
    };
  }, [isViewportReady, scrollportRef]);

  return {
    rootRef,
    activeIndex,
    isNavbarVisible,
    navigateTo,
  };
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Loader.module.css";

export type LoaderPlacement = "outside" | "inside";

type LoaderProps = {
  placement: LoaderPlacement;
  onComplete: () => void;
};

type AmbientAudioPair = {
  tracks: [HTMLAudioElement, HTMLAudioElement];
  activeIndex: number;
  isCrossfading: boolean;
  fadeProgress: number;
  fadeFrame: number;
  isMuted: boolean;
};

const LOADER_DURATION = 3000;
const HANDOFF_FADE_DURATION = 700;
const CROSSFADE_DURATION = 3;
const MUSIC_VOLUME = 0.12;
const MUSIC_SOURCE = "/portfolio-ambient-music.mp3";

function setTrackVolumes(pair: AmbientAudioPair) {
  const [first, second] = pair.tracks;

  if (pair.isMuted) {
    first.volume = 0;
    second.volume = 0;
    return;
  }

  if (pair.isCrossfading) {
    const progress = Math.max(0, Math.min(1, pair.fadeProgress));
    const nextIndex = 1 - pair.activeIndex;

    pair.tracks[pair.activeIndex].volume = MUSIC_VOLUME * (1 - progress);

    pair.tracks[nextIndex].volume = MUSIC_VOLUME * progress;

    return;
  }

  pair.tracks[pair.activeIndex].volume = MUSIC_VOLUME;
  pair.tracks[1 - pair.activeIndex].volume = 0;
}

export function Loader({ placement, onComplete }: LoaderProps) {
  const audioPairRef = useRef<AmbientAudioPair | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMusicEnabled, setIsMusicEnabled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const beginExit = useCallback(() => {
    if (exitTimerRef.current !== null) return;

    setIsExiting(true);
    const fadeDuration = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? 0
      : HANDOFF_FADE_DURATION;
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      setIsVisible(false);
      onComplete();
    }, fadeDuration);
  }, [onComplete]);

  useEffect(() => {
    if (!hasStarted) return;

    const startTime = performance.now();
    let frame = 0;

    const updateProgress = (time: number) => {
      const nextProgress = Math.min(
        100,
        ((time - startTime) / LOADER_DURATION) * 100,
      );
      setProgress(nextProgress);

      if (nextProgress >= 100) {
        beginExit();
      } else {
        frame = window.requestAnimationFrame(updateProgress);
      }
    };

    frame = window.requestAnimationFrame(updateProgress);
    return () => window.cancelAnimationFrame(frame);
  }, [beginExit, hasStarted]);

  useEffect(
    () => () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const tracks: [HTMLAudioElement, HTMLAudioElement] = [
      new Audio(MUSIC_SOURCE),
      new Audio(MUSIC_SOURCE),
    ];
    tracks.forEach((track) => {
      track.preload = "auto";
      track.volume = 0;
    });

    const pair: AmbientAudioPair = {
      tracks,
      activeIndex: 0,
      isCrossfading: false,
      fadeProgress: 0,
      fadeFrame: 0,
      isMuted: false,
    };
    audioPairRef.current = pair;

    const handleTimeUpdate = (index: number) => {
      const current = tracks[index];
      const remaining = current.duration - current.currentTime;
      if (
        pair.activeIndex !== index ||
        pair.isCrossfading ||
        !Number.isFinite(remaining) ||
        remaining > CROSSFADE_DURATION ||
        remaining <= 0
      ) {
        return;
      }

      const nextIndex = 1 - index;
      const next = tracks[nextIndex];
      pair.isCrossfading = true;
      pair.fadeProgress = 0;
      next.currentTime = 0;
      setTrackVolumes(pair);

      void next
        .play()
        .then(() => {
          const fadeStart = performance.now();
          const fadeDuration = remaining * 1000;
          const updateFade = (time: number) => {
            if (audioPairRef.current !== pair) return;
            pair.fadeProgress = Math.max(
              0,
              Math.min(1, (time - fadeStart) / fadeDuration),
            );
            setTrackVolumes(pair);

            if (pair.fadeProgress < 1) {
              pair.fadeFrame = window.requestAnimationFrame(updateFade);
            } else {
              pair.fadeFrame = 0;
            }
          };

          pair.fadeFrame = window.requestAnimationFrame(updateFade);
        })
        .catch(() => {
          pair.isCrossfading = false;
          pair.fadeProgress = 0;
          setTrackVolumes(pair);
          setAudioError(
            "Ambient music could not be looped. Please try playing it again.",
          );
        });
    };

    const handleEnded = (index: number) => {
      if (pair.activeIndex !== index) return;

      const current = tracks[index];
      const nextIndex = 1 - index;
      const next = tracks[nextIndex];

      if (pair.isCrossfading) {
        pair.activeIndex = nextIndex;
        pair.isCrossfading = false;
        pair.fadeProgress = 0;
        pair.fadeFrame = 0;
        current.currentTime = 0;
        setTrackVolumes(pair);
        return;
      }

      next.currentTime = 0;
      void next
        .play()
        .then(() => {
          pair.activeIndex = nextIndex;
          current.currentTime = 0;
          setTrackVolumes(pair);
        })
        .catch(() => {
          setIsMusicEnabled(false);
          setAudioError("Ambient music stopped and could not be restarted.");
        });
    };

    const handleAudioError = () => {
      setAudioError("Ambient music could not be loaded or played.");
    };

    const listeners = tracks.map((track, index) => {
      const onTimeUpdate = () => handleTimeUpdate(index);
      const onEnded = () => handleEnded(index);
      track.addEventListener("timeupdate", onTimeUpdate);
      track.addEventListener("ended", onEnded);
      track.addEventListener("error", handleAudioError);
      return { track, onTimeUpdate, onEnded };
    });

    return () => {
      if (pair.fadeFrame) window.cancelAnimationFrame(pair.fadeFrame);
      listeners.forEach(({ track, onTimeUpdate, onEnded }) => {
        track.removeEventListener("timeupdate", onTimeUpdate);
        track.removeEventListener("ended", onEnded);
        track.removeEventListener("error", handleAudioError);
        track.pause();
        track.removeAttribute("src");
        track.load();
      });
      audioPairRef.current = null;
    };
  }, []);

  const enterWithSound = useCallback(() => {
    if (hasStarted) return;

    const pair = audioPairRef.current;
    if (!pair) {
      setAudioError("Ambient music is not ready yet. Please try again.");
      return;
    }

    const track = pair.tracks[pair.activeIndex];
    track.volume = pair.isMuted ? 0 : MUSIC_VOLUME;
    void track
      .play()
      .then(() => {
        setIsMusicEnabled(true);
        setAudioError(null);
      })
      .catch(() => {
        setAudioError("Ambient music could not be played. Please try again.");
      });
    setHasStarted(true);
  }, [hasStarted]);

  const toggleMute = useCallback(() => {
    const pair = audioPairRef.current;
    if (!pair) return;

    const nextMuted = !pair.isMuted;
    pair.isMuted = nextMuted;
    setIsMuted(nextMuted);
    setTrackVolumes(pair);
  }, []);

  return (
    <>
      {isVisible && (
        <section
          className={styles.overlay}
          data-placement={placement}
          data-started={hasStarted ? "true" : "false"}
          data-exiting={isExiting ? "true" : "false"}
          aria-label="Portfolio loading"
          aria-hidden={isExiting}
          inert={isExiting}
        >
          <svg
            id="loader-sumi-scene"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            aria-label="Minimal sumi-e ink painting of a small solitary boat and rower gliding across a vast calm lake beneath distant misty mountains"
            className={styles.scene}
          >
            <defs>
              <filter
                id="loader-washi-grain"
                x="0%"
                y="0%"
                width="100%"
                height="100%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.65"
                  numOctaves="4"
                  seed="12"
                  result="noise"
                />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.32  0 0 0 0 0.28  0 0 0 0 0.24  0 0 0 0.045 0"
                  in="noise"
                  result="warmNoise"
                />
                <feComposite
                  in="warmNoise"
                  in2="SourceGraphic"
                  operator="over"
                />
              </filter>
              <filter
                id="loader-brush"
                x="-10%"
                y="-10%"
                width="120%"
                height="120%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.018 0.03"
                  numOctaves="3"
                  seed="7"
                  result="turb"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="turb"
                  scale="9"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
              <filter
                id="loader-mist-blur"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="20" />
              </filter>
              <linearGradient
                id="loader-sky-grad"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#F0E5D5" />
                <stop offset="56%" stopColor="#EADCC9" />
                <stop offset="100%" stopColor="#E2D2BC" />
              </linearGradient>
              <linearGradient
                id="loader-mountain-wash"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#A89B88" stopOpacity="0.34" />
                <stop offset="70%" stopColor="#C8B49A" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#EADCC9" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="loader-lake-wash"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#EADCC9" stopOpacity="0.12" />
                <stop offset="45%" stopColor="#C8B49A" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#A89B88" stopOpacity="0.26" />
              </linearGradient>
            </defs>
            <g id="loader-layer-sky">
              <rect width="1440" height="900" fill="url(#loader-sky-grad)" />
              <ellipse
                cx="460"
                cy="220"
                rx="520"
                ry="150"
                fill="#F0E5D5"
                opacity="0.55"
                filter="url(#loader-mist-blur)"
              />
              <rect
                width="1440"
                height="900"
                fill="transparent"
                filter="url(#loader-washi-grain)"
              />
            </g>
            <g id="loader-layer-distant-mountains">
              <path
                d="M -40 505 Q 200 455 440 482 Q 660 506 840 462 Q 960 434 1020 368 C 1036 350 1052 350 1068 368 Q 1160 465 1480 495 L 1480 565 L -40 565 Z"
                fill="url(#loader-mountain-wash)"
                filter="url(#loader-brush)"
              />
            </g>
            <g id="loader-layer-mist" className={styles.mistSlow}>
              <ellipse
                cx="720"
                cy="518"
                rx="740"
                ry="34"
                fill="#F0E5D5"
                opacity="0.82"
                filter="url(#loader-mist-blur)"
              />
            </g>
            <g id="loader-layer-lake">
              <rect
                x="0"
                y="525"
                width="1440"
                height="375"
                fill="url(#loader-lake-wash)"
              />
              <g
                stroke="#A89B88"
                strokeWidth="0.8"
                opacity="0.35"
                fill="none"
                strokeLinecap="round"
              >
                <path d="M 180 572 Q 310 570 440 573" />
                <path d="M 980 598 Q 1120 596 1260 599" />
                <path d="M 280 760 Q 450 758 620 761" />
              </g>
            </g>
            <g id="loader-layer-boat" className={styles.boatGlide}>
              <g
                className={styles.ripple}
                stroke="#777064"
                strokeLinecap="round"
                fill="none"
              >
                <path d="M 555 662 Q 590 661 626 663" strokeWidth="0.9" />
                <path d="M 530 668 Q 574 667 618 669" strokeWidth="0.7" />
              </g>
              <path
                d="M 624 657 C 646 663 676 663 700 655 L 690 662 C 670 666 648 666 631 662 Z"
                fill="#51483F"
                opacity="0.86"
              />
              <g id="loader-boatman" fill="#383832" opacity="0.84">
                <path d="M 652 657 C 651 647 654 641 658 639 C 662 641 664 648 663 657 Z" />
                <circle cx="658" cy="635" r="2.6" />
                <path d="M 650 634 Q 658 628 666 634 Z" />
              </g>
              <line
                x1="661"
                y1="644"
                x2="646"
                y2="668"
                stroke="#51483F"
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.78"
                className={styles.oar}
              />
              <ellipse
                cx="662"
                cy="667"
                rx="28"
                ry="2.2"
                fill="#777064"
                opacity="0.18"
              />
            </g>
          </svg>

          <footer className={styles.footer}>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label="Portfolio loading"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <div
                className={styles.progressFill}
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <div className={styles.progressLabels}>
              <span>
                {!hasStarted
                  ? "Choose how to enter"
                  : progress >= 100
                    ? "Ready · Opening shore"
                    : "Entering stillness"}
              </span>
              <span className={styles.percentage}>{Math.round(progress)}%</span>
            </div>
            {!hasStarted && (
              <div className={styles.choices}>
                <button
                  type="button"
                  className={styles.choice}
                  onClick={enterWithSound}
                >
                  Enter with sound
                </button>
                <button
                  type="button"
                  className={styles.choice}
                  onClick={() => setHasStarted(true)}
                >
                  Enter quietly
                </button>
              </div>
            )}
          </footer>
        </section>
      )}
      {isMusicEnabled && (
        <button
          type="button"
          className={styles.muteControl}
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute ambient music" : "Mute ambient music"}
          aria-pressed={isMuted}
        >
          {isMuted ? "Unmute music" : "Mute music"}
        </button>
      )}
      {audioError && (
        <p className={styles.audioError} role="alert">
          {audioError}
        </p>
      )}
    </>
  );
}

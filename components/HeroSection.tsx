'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { HERO_MEDIA, HERO_STATES, type HeroState } from '@/data/nimb';

interface HeroLayerProps {
  state: HeroState;
  index: number;
  progress: MotionValue<number>;
}

const FADE_WINDOWS: Array<[number, number]> = [
  [0, 0], // State 1: base
  [0.16, 0.24], // State 2 enters
  [0.36, 0.44], // State 3 enters
  [0.56, 0.64], // State 4 enters
  [0.76, 0.84], // State 5 enters
];

function HeroImageLayer({ state, index, progress }: HeroLayerProps) {
  const [fadeStart, fadeEnd] = FADE_WINDOWS[index];

  const opacity = useTransform(
    progress,
    index === 0 ? [0, 1] : [fadeStart, fadeEnd],
    index === 0 ? [1, 1] : [0, 1]
  );

  const scale = useTransform(
    progress,
    index === 0 ? [0, 0.24] : [fadeStart, Math.min(1, fadeEnd + 0.14)],
    index === 0 ? [1.0, 1.05] : [1.06, 1.0]
  );

  return (
    <motion.div
      style={{ opacity, scale, zIndex: index + 1 }}
      className="absolute inset-0 will-change-transform will-change-[opacity]"
      aria-hidden={index !== 0}
    >
      <Image
        src={state.src}
        alt={state.alt}
        fill
        priority
        loading="eager"
        decoding="async"
        sizes="100vw"
        referrerPolicy="no-referrer"
        style={{ objectPosition: state.objectPosition }}
        className="object-cover select-none pointer-events-none"
      />
      <div className={`absolute inset-0 ${state.scrimClass}`} />
    </motion.div>
  );
}

function getStateIndex(p: number): number {
  if (p < 0.2) return 0;
  if (p < 0.4) return 1;
  if (p < 0.6) return 2;
  if (p < 0.8) return 3;
  return 4;
}

const STATE_SCROLL_TARGETS = [0.02, 0.28, 0.48, 0.68, 0.88];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.25,
    restDelta: 0.0005,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIdx = getStateIndex(latest);
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  // Synchronized UNITY BOYS typography color across all 5 states
  const titleColor = useTransform(
    smoothProgress,
    [0, 0.16, 0.24, 0.56, 0.64, 0.76, 0.84, 1],
    [
      HERO_STATES[0].textColor,
      HERO_STATES[0].textColor,
      HERO_STATES[1].textColor,
      HERO_STATES[2].textColor,
      HERO_STATES[3].textColor,
      HERO_STATES[3].textColor,
      HERO_STATES[4].textColor,
      HERO_STATES[4].textColor,
    ]
  );

  // Synchronized UNITY BOYS scale choreography
  const titleScale = useTransform(
    smoothProgress,
    [0, 0.16, 0.24, 0.44, 0.56, 0.64, 0.76, 0.84, 0.94, 1],
    [
      HERO_STATES[0].titleScale,
      HERO_STATES[0].titleScale,
      HERO_STATES[1].titleScale,
      HERO_STATES[2].titleScale,
      HERO_STATES[2].titleScale,
      HERO_STATES[3].titleScale,
      HERO_STATES[3].titleScale,
      HERO_STATES[4].titleScale,
      HERO_STATES[4].titleScale,
      0.84,
    ]
  );

  // Synchronized badge border & text color
  const badgeBorderColor = useTransform(
    smoothProgress,
    [0, 0.16, 0.24, 0.56, 0.64, 0.76, 0.84, 1],
    [
      HERO_STATES[0].textColor,
      HERO_STATES[0].textColor,
      HERO_STATES[1].textColor,
      HERO_STATES[2].textColor,
      HERO_STATES[3].textColor,
      HERO_STATES[3].textColor,
      HERO_STATES[4].textColor,
      HERO_STATES[4].textColor,
    ]
  );

  // Synchronized bottom caption color (dark on bright states 01 & 04, white on dark states 02, 03, 05)
  const captionColor = useTransform(
    smoothProgress,
    [0, 0.16, 0.24, 0.56, 0.64, 0.76, 0.84, 1],
    [
      HERO_STATES[0].captionColor,
      HERO_STATES[0].captionColor,
      HERO_STATES[1].captionColor,
      HERO_STATES[2].captionColor,
      HERO_STATES[3].captionColor,
      HERO_STATES[3].captionColor,
      HERO_STATES[4].captionColor,
      HERO_STATES[4].captionColor,
    ]
  );

  // Subtle exit transition into Identidade section across final 10% of track
  const heroTextY = useTransform(smoothProgress, [0.9, 1], [0, -28]);
  const exitCurtainOpacity = useTransform(smoothProgress, [0.9, 1], [0, 0.92]);

  const jumpToState = (idx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const travel = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + travel * STATE_SCROLL_TARGETS[idx],
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Apresentação UNITY BOYS"
      className="relative w-full h-[300svh] md:h-[350vh] bg-white"
    >
      <div className="sticky top-0 w-full h-[100svh] min-h-[580px] md:min-h-[680px] overflow-hidden">
        {/* Background: 5 preloaded full-bleed real Unity Boys photographs */}
        <div className="absolute inset-0 z-10 bg-[#141414]">
          {HERO_STATES.map((state, idx) => (
            <HeroImageLayer
              key={state.id}
              state={state}
              index={idx}
              progress={smoothProgress}
            />
          ))}

          <motion.div
            style={{ opacity: exitCurtainOpacity }}
            className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-white/35 to-white pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Foreground: Sticky centered badge + UNITY BOYS monumental two-line lockup */}
        <motion.div
          style={{ y: heroTextY }}
          className="relative z-20 w-full h-full flex flex-col items-center justify-center px-6 md:px-10 text-center pointer-events-none"
        >
          <motion.div
            style={{ scale: titleScale }}
            className="flex flex-col items-center gap-3 md:gap-4 will-change-transform"
          >
            <motion.span
              style={{
                color: badgeBorderColor,
                borderColor: badgeBorderColor,
              }}
              className="text-[12px] md:text-[14px] leading-none uppercase tracking-[0.14em] border border-b-2 px-3 py-1.5 whitespace-nowrap"
            >
              Garotos da Unidade
            </motion.span>

            <motion.h1
              style={{ color: titleColor }}
              className="unity-display-hero uppercase select-none text-center"
            >
              <span className="block">UNITY</span>
              <span className="block">BOYS</span>
            </motion.h1>
          </motion.div>
        </motion.div>

        {/* Bottom Caption + 5-state interactive progress bar */}
        <div className="absolute inset-x-0 bottom-0 z-30 px-6 md:px-8 pb-6 md:pb-8 flex flex-col items-center gap-4">
          <motion.p
            style={{ color: captionColor }}
            className="text-[16px] md:text-[22px] leading-snug tracking-[-0.01em] text-center max-w-md text-balance pointer-events-none"
          >
            {HERO_MEDIA.caption}
          </motion.p>

          <div className="w-full max-w-7xl flex items-center justify-between gap-4">
            <motion.div
              style={{ color: captionColor }}
              className="flex items-center gap-3 text-[12px] uppercase tracking-[0.1em] tabular-nums"
            >
              {HERO_STATES.map((state, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={state.id}
                    type="button"
                    onClick={() => jumpToState(idx)}
                    aria-label={`Ver cena ${state.index}: ${state.label}`}
                    aria-current={isActive ? 'step' : undefined}
                    className={`py-1 transition-opacity duration-150 cursor-pointer border-b ${
                      isActive
                        ? 'opacity-100 border-current font-bold'
                        : 'opacity-50 border-transparent hover:opacity-85'
                    }`}
                  >
                    {state.index}
                  </button>
                );
              })}
            </motion.div>

            <motion.div
              style={{ color: captionColor }}
              className="hidden sm:block flex-1 max-w-[200px] h-px bg-current/25 relative overflow-hidden"
            >
              <motion.div
                style={{
                  scaleX: smoothProgress,
                  transformOrigin: '0% 50%',
                  backgroundColor: captionColor,
                }}
                className="absolute inset-0"
              />
            </motion.div>

            <motion.span
              style={{ color: captionColor }}
              className="text-[12px] uppercase tracking-[0.1em] tabular-nums whitespace-nowrap"
            >
              {HERO_STATES[activeIndex].label}
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}

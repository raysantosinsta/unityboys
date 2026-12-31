'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { LookbookPlate } from '@/data/nimb';

interface LookbookSectionProps {
  plates: LookbookPlate[];
  onSelectPlate: (plateId: string) => void;
  onOpenArchive: () => void;
}

interface ParallaxPlateProps {
  plate: LookbookPlate;
  onSelect: (plateId: string) => void;
}

function ParallaxLookPlate({ plate, onSelect }: ParallaxPlateProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Subtle vertical drift at varying speeds per plate for editorial depth behind "BY NIMB"
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [plate.parallaxOffset, -plate.parallaxOffset]
  );

  return (
    <div
      ref={ref}
      className={`${plate.desktopSpanClass} ${plate.staggerClass || ''} w-full`}
    >
      <motion.div style={{ y }} className="will-change-transform">
        <button
          type="button"
          onClick={() => onSelect(plate.id)}
          className={`group relative block w-full overflow-hidden bg-[#F7F7F7] ${plate.mobileHeightClass} ${plate.desktopHeightClass} text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00000]`}
        >
          <Image
            src={plate.image}
            alt={plate.alt}
            fill
            sizes={
              plate.row === 5
                ? '100vw'
                : '(max-width: 768px) 50vw, (max-width: 1280px) 45vw, 600px'
            }
            referrerPolicy="no-referrer"
            style={{ objectPosition: plate.objectPosition || 'center top' }}
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4 md:p-6">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] md:text-[12px] uppercase tracking-[0.1em] text-white/80 tabular-nums">
                Plate {plate.plateNumber} · {plate.category}
              </span>
              <span className="text-[16px] md:text-[22px] leading-tight uppercase text-white">
                {plate.title}
              </span>
            </div>
            <ArrowUpRight
              className="w-4 h-4 md:w-5 md:h-5 text-white shrink-0"
              aria-hidden="true"
            />
          </div>
        </button>

        {/* Quiet unboxed plate caption under each floating image */}
        <div className="mt-2.5 flex items-center justify-between gap-3 text-[11px] md:text-[12px] uppercase tracking-[0.06em] text-[#595959]">
          <span className="tabular-nums text-black">
            {plate.plateNumber} — {plate.title}
          </span>
          <span className="hidden sm:inline truncate">{plate.category}</span>
        </div>
      </motion.div>
    </div>
  );
}

export function LookbookSection({
  plates,
  onSelectPlate,
  onOpenArchive,
}: LookbookSectionProps) {
  const galleryRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start start', 'end end'],
  });

  // Gentle breathing scale on the sticky "BY NIMB" wordmark while photos rise behind it
  const stickyScale = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0.95, 1.03, 1.0, 1.04, 0.94]
  );

  const stickyOpacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.88, 1],
    [1, 1, 1, 0.25]
  );

  const rows: Array<1 | 2 | 3 | 4 | 5> = [1, 2, 3, 4, 5];

  return (
    <section
      id="lookbook"
      className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-16 md:pt-24 pb-16 md:pb-24 flex flex-col gap-16 md:gap-28 border-t border-[#E5E5E5]"
    >
      {/* Opening Look Book Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="nimb-display-xl text-[#CE0000] uppercase">Look Book</h2>
          <p className="text-[16px] md:text-[18px] text-[#595959] max-w-md">
            Autumn / Winter 2026 — nine field studies gliding behind the house
            mark. Select any plate to inspect fabric specifications.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenArchive}
          className="inline-flex items-center justify-center bg-black text-white px-7 py-4 text-[15px] leading-none uppercase tracking-[0.06em] hover:bg-[#CE0000] transition-colors duration-150 self-start md:self-end whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00000]"
        >
          Learn More
        </button>
      </div>

      {/* Sticky "BY NIMB" + Asymmetric Scrolling Gallery Stage */}
      <div ref={galleryRef} className="relative w-full overflow-visible">
        {/* Sticky foreground typography: images pass cleanly BEHIND this wordmark */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none flex flex-col items-stretch"
        >
          <div className="sticky top-0 w-full h-[100svh] flex items-center justify-center">
            <motion.h3
              style={{ scale: stickyScale, opacity: stickyOpacity }}
              className="nimb-display-lg text-[#CE0000] uppercase text-center select-none will-change-transform tracking-[-0.045em] px-4"
            >
              By Nimb
            </motion.h3>
          </div>
        </div>

        {/* Asymmetric 5-row staggered editorial grid passing BEHIND "BY NIMB" */}
        <div className="relative z-10 flex flex-col gap-y-24 md:gap-y-36 lg:gap-y-44 pt-12 md:pt-20 pb-8">
          {rows.map((rowNum) => {
            const rowPlates = plates.filter((p) => p.row === rowNum);
            if (rowPlates.length === 0) return null;

            if (rowNum === 5) {
              return (
                <div
                  key={`row-${rowNum}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-x-4 items-start pt-8 md:pt-16"
                >
                  {rowPlates.map((plate) => (
                    <ParallaxLookPlate
                      key={plate.id}
                      plate={plate}
                      onSelect={onSelectPlate}
                    />
                  ))}
                </div>
              );
            }

            return (
              <div
                key={`row-${rowNum}`}
                className="grid grid-cols-2 md:grid-cols-12 gap-x-4 md:gap-x-3 items-start"
              >
                {rowPlates.map((plate) => (
                  <ParallaxLookPlate
                    key={plate.id}
                    plate={plate}
                    onSelect={onSelectPlate}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

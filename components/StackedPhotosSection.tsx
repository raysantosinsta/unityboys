'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { STACKED_FOOTER_PHOTOS, type StackedPhoto } from '@/data/nimb';
import { useIsMobile } from '@/hooks/use-mobile';

interface DraggablePhotoCardProps {
  photo: StackedPhoto;
  isMobile: boolean;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  onMoved: () => void;
}

function DraggablePhotoCard({
  photo,
  isMobile,
  constraintsRef,
  onMoved,
}: DraggablePhotoCardProps) {
  return (
    <div
      style={{ zIndex: photo.zIndex }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <motion.div
        drag={isMobile ? 'x' : true}
        dragDirectionLock={isMobile}
        dragConstraints={constraintsRef}
        dragElastic={0.14}
        dragMomentum={false}
        initial={{ x: 0, y: 0, rotate: photo.rotate, opacity: 1 }}
        whileHover={{
          scale: 1.02,
          rotate: photo.rotate,
          transition: { type: 'spring', bounce: 0, duration: 0.8 },
        }}
        whileTap={{
          scale: 1.0,
          rotate: photo.rotate,
          cursor: 'grabbing',
          transition: { type: 'spring', bounce: 0, duration: 0.2 },
        }}
        onDragStart={onMoved}
        onMouseDown={(e) => {
          // Matches original Framer handler preventing native browser ghost image drag
          e.preventDefault();
        }}
        tabIndex={0}
        aria-label={`Draggable photo: ${photo.caption}. Drag left or right to reveal photos underneath.`}
        style={{
          touchAction: isMobile ? 'pan-y' : 'none',
        }}
        className="pointer-events-auto relative w-[min(82vw,360px)] sm:w-[440px] md:w-[560px] aspect-[1.4] cursor-grab select-none border border-white/[0.07] bg-[#141414] overflow-hidden will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CE0000]"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          draggable={false}
          sizes="(max-width: 640px) 82vw, (max-width: 768px) 440px, 560px"
          referrerPolicy="no-referrer"
          style={{ objectPosition: photo.objectPosition }}
          className="object-cover pointer-events-none select-none"
        />
      </motion.div>
    </div>
  );
}

export function StackedPhotosSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const [hasMoved, setHasMoved] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const handleReset = () => {
    setHasMoved(false);
    setResetKey((prev) => prev + 1);
  };

  return (
    <section
      aria-label="Interactive Stacked Studio Photographs"
      className="relative w-full bg-black text-white overflow-hidden"
    >
      {/* Top dark fade overlay matching original Framer Footer Images (height: 144px) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-20 md:h-36 z-40 pointer-events-none bg-gradient-to-b from-black to-transparent"
      />

      {/* Quiet utility row sitting above stack */}
      <div className="relative z-50 max-w-7xl mx-auto px-6 md:px-8 pt-8 flex items-center justify-between gap-4">
        <span className="text-[12px] uppercase tracking-[0.12em] text-white/60 tabular-nums">
          Archive Stack · 03 Prints
        </span>

        {hasMoved ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.1em] text-white hover:text-[#CE0000] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Stack</span>
          </button>
        ) : (
          <span className="text-[12px] uppercase tracking-[0.1em] text-white/60 whitespace-nowrap">
            Drag to Explore
          </span>
        )}
      </div>

      {/* Draggable stack stage (padding: 240px 0 on desktop matching reference) */}
      <div
        ref={stageRef}
        className="relative w-full flex items-center justify-center px-6 py-24 sm:py-36 md:py-52 lg:py-60 overflow-hidden"
      >
        <div
          key={resetKey}
          className="relative w-[min(82vw,360px)] sm:w-[440px] md:w-[560px] aspect-[1.4]"
        >
          {STACKED_FOOTER_PHOTOS.map((photo) => (
            <DraggablePhotoCard
              key={photo.id}
              photo={photo}
              isMobile={isMobile}
              constraintsRef={stageRef}
              onMoved={() => setHasMoved(true)}
            />
          ))}
        </div>
      </div>

      {/* Bottom dark fade overlay matching original Framer Footer Images (height: 144px) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 md:h-36 z-40 pointer-events-none bg-gradient-to-t from-black to-transparent"
      />
    </section>
  );
}

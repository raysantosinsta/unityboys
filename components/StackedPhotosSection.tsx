'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { STACKED_FOOTER_PHOTOS, type StackedPhoto } from '@/data/nimb';
import { useIsMobile } from '@/hooks/use-mobile';

interface StackSlotStyle {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  zIndex: number;
  brightness: string;
}

function getSlotStyle(depth: number, isMobile: boolean): StackSlotStyle {
  const spread = isMobile ? 16 : 34;
  if (depth === 0) {
    return {
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      zIndex: 30,
      brightness: 'brightness-100',
    };
  }
  if (depth === 1) {
    return {
      x: -spread,
      y: isMobile ? 10 : 14,
      rotate: -6,
      scale: 0.96,
      zIndex: 20,
      brightness: 'brightness-75',
    };
  }
  return {
    x: spread,
    y: isMobile ? 18 : 24,
    rotate: 6,
    scale: 0.92,
    zIndex: 10,
    brightness: 'brightness-60',
  };
}

interface DraggablePhotoCardProps {
  photo: StackedPhoto;
  depth: number;
  isMobile: boolean;
  isExiting: boolean;
  exitDirection: 1 | -1;
  onThrow: (direction: 1 | -1) => void;
  onBringToFront: () => void;
}

function DraggablePhotoCard({
  photo,
  depth,
  isMobile,
  isExiting,
  exitDirection,
  onThrow,
  onBringToFront,
}: DraggablePhotoCardProps) {
  const isFront = depth === 0;
  const slot = getSlotStyle(depth, isMobile);
  const dragX = useMotionValue(0);
  const tilt = useTransform(dragX, [-500, 0, 500], [-18, 0, 18]);
  const [dragging, setDragging] = useState(false);
  const didDragRef = useRef(false);

  const handleDragStart = () => {
    setDragging(true);
    didDragRef.current = false;
  };

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 8) {
      didDragRef.current = true;
    }
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setDragging(false);
    const distanceThreshold = isMobile ? 60 : 100;
    const velocityThreshold = 340;

    if (
      info.offset.x > distanceThreshold ||
      info.velocity.x > velocityThreshold
    ) {
      didDragRef.current = true;
      onThrow(1);
      return;
    }

    if (
      info.offset.x < -distanceThreshold ||
      info.velocity.x < -velocityThreshold
    ) {
      didDragRef.current = true;
      onThrow(-1);
      return;
    }

    dragX.set(0);
  };

  const handleClick = () => {
    if (isFront) {
      // Single click (no drag) throws the front card off-screen to reveal the next one
      if (!didDragRef.current && !isExiting) {
        onThrow(1);
      }
      didDragRef.current = false;
    } else {
      onBringToFront();
    }
  };

  // Compute target off-screen X so the photo visibly slides completely outside the viewport
  const offScreenX =
    exitDirection * (typeof window !== 'undefined' ? window.innerWidth + 420 : 1400);

  return (
    <div
      style={{ zIndex: isExiting ? 40 : slot.zIndex }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <motion.div
        drag={isFront && !isExiting ? 'x' : false}
        dragElastic={0.9}
        dragMomentum={false}
        initial={{
          x: slot.x,
          y: slot.y,
          rotate: slot.rotate,
          scale: Math.max(0.88, slot.scale - 0.04),
          opacity: isFront ? 1 : 0.65,
        }}
        style={
          isFront
            ? {
                x: dragX,
                rotate: tilt,
                touchAction: 'pan-y',
              }
            : {
                touchAction: 'auto',
              }
        }
        animate={
          isExiting
            ? {
                x: offScreenX,
                y: 28,
                rotate: exitDirection * 18,
                scale: 0.96,
                opacity: 1,
              }
            : {
                x: isFront ? (dragging ? undefined : 0) : slot.x,
                y: slot.y,
                rotate: isFront ? (dragging ? undefined : 0) : slot.rotate,
                scale: slot.scale,
                opacity: 1,
              }
        }
        transition={
          isExiting
            ? {
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }
            : {
                type: 'spring',
                stiffness: 260,
                damping: 26,
                mass: 0.9,
              }
        }
        whileHover={
          !isExiting
            ? isFront
              ? { scale: 1.015 }
              : { scale: slot.scale + 0.03, y: slot.y - 4 }
            : undefined
        }
        whileTap={isFront && !isExiting ? { cursor: 'grabbing' } : undefined}
        onPointerDown={() => {
          didDragRef.current = false;
        }}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onClick={handleClick}
        onMouseDown={(e) => {
          if (isFront) e.preventDefault();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || (isFront && (e.key === 'Enter' || e.key === ' '))) {
            e.preventDefault();
            onThrow(1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            onThrow(-1);
          } else if (!isFront && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onBringToFront();
          }
        }}
        aria-label={
          isFront
            ? `Foto em destaque: ${photo.caption}. Clique ou arraste até sair da tela para ver a próxima.`
            : `Trazer para frente: ${photo.caption}`
        }
        className={`pointer-events-auto relative w-[min(80vw,340px)] sm:w-[440px] md:w-[560px] aspect-[1.4] select-none border border-white/15 bg-[#141414] overflow-hidden will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CE0000] transition-[filter] duration-200 ${
          isFront ? 'cursor-grab active:cursor-grabbing shadow-2xl' : 'cursor-pointer'
        } ${slot.brightness}`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          draggable={false}
          sizes="(max-width: 640px) 80vw, (max-width: 768px) 440px, 560px"
          referrerPolicy="no-referrer"
          style={{ objectPosition: photo.objectPosition }}
          className="object-cover pointer-events-none select-none"
        />
      </motion.div>
    </div>
  );
}

const DEFAULT_ORDER = STACKED_FOOTER_PHOTOS.map((p) => p.id);

export function StackedPhotosSection() {
  const isMobile = useIsMobile();
  const [order, setOrder] = useState<string[]>(DEFAULT_ORDER);
  const [exiting, setExiting] = useState<{ id: string; dir: 1 | -1 } | null>(null);
  const [cycles, setCycles] = useState<Record<string, number>>({});
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const isDefaultOrder = order.every((id, idx) => id === DEFAULT_ORDER[idx]);
  const frontId = order[0];
  const frontPhoto =
    STACKED_FOOTER_PHOTOS.find((p) => p.id === frontId) ||
    STACKED_FOOTER_PHOTOS[0];
  const frontOriginalIndex = STACKED_FOOTER_PHOTOS.findIndex(
    (p) => p.id === frontPhoto.id
  );

  const throwTopCard = (dir: 1 | -1) => {
    if (exiting) return;
    const targetId = order[0];
    setExiting({ id: targetId, dir });

    timerRef.current = window.setTimeout(() => {
      setOrder((prev) => {
        if (prev[0] !== targetId) return prev;
        return [...prev.slice(1), prev[0]];
      });
      setCycles((prev) => ({
        ...prev,
        [targetId]: (prev[targetId] || 0) + 1,
      }));
      setExiting(null);
      timerRef.current = null;
    }, 260);
  };

  const showPrev = () => {
    if (exiting) return;
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  const bringToFront = (id: string) => {
    if (exiting) return;
    setOrder((prev) => {
      const idx = prev.indexOf(id);
      if (idx <= 0) return prev;
      return [...prev.slice(idx), ...prev.slice(0, idx)];
    });
  };

  const handleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setExiting(null);
    setOrder(DEFAULT_ORDER);
  };

  return (
    <section
      aria-label="Galeria interativa de registros UNITY BOYS"
      className="relative w-full bg-black text-white overflow-x-clip"
    >
      {/* Top quiet header row */}
      <div className="relative z-40 max-w-7xl mx-auto px-6 md:px-8 pt-10 flex items-center justify-between gap-4">
        <span className="text-[12px] uppercase tracking-[0.12em] text-white/70 tabular-nums">
          Arquivo · {String(frontOriginalIndex + 1).padStart(2, '0')} /{' '}
          {String(STACKED_FOOTER_PHOTOS.length).padStart(2, '0')}
        </span>

        {!isDefaultOrder ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.1em] text-white hover:text-[#CE0000] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reorganizar pilha</span>
          </button>
        ) : (
          <span className="text-[12px] uppercase tracking-[0.1em] text-white/70 whitespace-nowrap">
            Clique ou arraste para fora
          </span>
        )}
      </div>

      {/* Interactive stacked deck stage (allows dragged card to leave the viewport cleanly) */}
      <div className="relative w-full flex items-center justify-center px-6 pt-16 pb-16 sm:pt-24 sm:pb-24 md:pt-28 md:pb-28">
        <div className="relative w-[min(80vw,340px)] sm:w-[440px] md:w-[560px] aspect-[1.4]">
          {STACKED_FOOTER_PHOTOS.map((photo) => {
            const depth = order.indexOf(photo.id);
            const isThisExiting = exiting?.id === photo.id;
            return (
              <DraggablePhotoCard
                key={`${photo.id}-${cycles[photo.id] || 0}`}
                photo={photo}
                depth={depth}
                isMobile={isMobile}
                isExiting={isThisExiting}
                exitDirection={exiting?.dir || 1}
                onThrow={throwTopCard}
                onBringToFront={() => bringToFront(photo.id)}
              />
            );
          })}
        </div>
      </div>

      {/* Accessible browse bar: caption, prev/next arrows, and direct photo selectors */}
      <div className="relative z-40 max-w-7xl mx-auto px-6 md:px-8 pb-12 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-6">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/60 tabular-nums">
              Registro em destaque
            </span>
            <p className="text-[18px] md:text-[20px] uppercase tracking-[-0.01em] text-white">
              {frontPhoto.caption}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Ver foto anterior"
              className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-2.5 text-[12px] uppercase tracking-[0.08em] text-white hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              onClick={() => throwTopCard(1)}
              aria-label="Ver próxima foto"
              className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-2.5 text-[12px] uppercase tracking-[0.08em] text-white hover:bg-[#CE0000] hover:border-[#CE0000] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Próxima</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clickable thumbnails to jump straight to any photo underneath */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {STACKED_FOOTER_PHOTOS.map((photo, idx) => {
            const isActive = photo.id === frontPhoto.id;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => bringToFront(photo.id)}
                aria-label={`Ver ${photo.caption}`}
                aria-pressed={isActive}
                className={`group flex items-center gap-3 border p-2 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#CE0000] bg-white/10'
                    : 'border-white/15 hover:border-white/40 bg-transparent'
                }`}
              >
                <div className="relative w-14 h-10 sm:w-16 sm:h-11 shrink-0 overflow-hidden bg-[#141414]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="64px"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: photo.objectPosition }}
                    className={`object-cover transition-opacity duration-150 ${
                      isActive
                        ? 'opacity-100'
                        : 'opacity-60 group-hover:opacity-90'
                    }`}
                  />
                </div>
                <div className="hidden sm:flex flex-col min-w-0 gap-0.5">
                  <span className="text-[11px] uppercase tracking-[0.1em] text-white/60 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-[12px] uppercase tracking-[0.04em] text-white truncate">
                    {photo.caption}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

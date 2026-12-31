'use client';

import { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Collaboration } from '@/data/nimb';
import { EditorialImage } from './EditorialImage';

interface CollabsSectionProps {
  collaborations: Collaboration[];
  onInquireCollab: (partner: string) => void;
}

export function CollabsSection({
  collaborations,
  onInquireCollab,
}: CollabsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="collabs"
      className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 flex flex-col gap-10 border-t border-[#E5E5E5]"
    >
      <div className="flex flex-col gap-4 max-w-3xl">
        <h2 className="nimb-display-xl text-[#CE0000] uppercase">
          Creative Collabs
        </h2>
        <p className="text-[19px] md:text-[20px] leading-[1.35] text-[#595959] text-pretty">
          Explore our collaborations where style and craftsmanship unite to create
          something unique.
        </p>
      </div>

      <div className="flex flex-col divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
        {collaborations.map((collab) => {
          const isExpanded = expandedId === collab.id;
          const hasImage = Boolean(collab.image);

          return (
            <article key={collab.id} className="py-10 flex flex-col gap-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {hasImage ? (
                  <>
                    <div className="lg:col-span-5 flex flex-col gap-5">
                      <blockquote className="nimb-headline-md text-black uppercase text-balance">
                        {collab.quote}
                      </blockquote>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[18px] uppercase tracking-[0.02em] text-[#595959]">
                          {collab.partner}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggle(collab.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.08em] text-black hover:text-[#CE0000] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{isExpanded ? 'Hide Notes' : 'Capsule Notes'}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pt-3">
                        {collab.metrics.map((metric) => (
                          <div key={metric.label} className="flex flex-col gap-1">
                            <span className="nimb-headline-lg font-bold text-[#CE0000] tabular-nums">
                              {metric.value}
                            </span>
                            <span className="text-[12px] uppercase tracking-[0.06em] text-[#595959]">
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-7">
                      <EditorialImage
                        src={collab.image!}
                        alt={collab.alt || collab.partner}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="w-full h-[320px] md:h-[400px]"
                        imgClassName="object-cover object-top"
                        fallbackLabel={collab.partner}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="lg:col-span-6 flex flex-col gap-4">
                      <blockquote className="nimb-headline-md text-black uppercase text-balance">
                        {collab.quote}
                      </blockquote>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[18px] uppercase tracking-[0.02em] text-[#595959]">
                          {collab.partner}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggle(collab.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.08em] text-black hover:text-[#CE0000] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{isExpanded ? 'Hide Notes' : 'Capsule Notes'}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                    <div className="lg:col-span-6 grid grid-cols-3 gap-6">
                      {collab.metrics.map((metric) => (
                        <div key={metric.label} className="flex flex-col gap-1">
                          <span className="nimb-headline-lg text-[#CE0000] tabular-nums">
                            {metric.value}
                          </span>
                          <span className="text-[13px] uppercase tracking-[0.05em] text-[#595959]">
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-[#F7F7F7] border border-[#E5E5E5] p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                  >
                    <div className="md:col-span-5 flex flex-col gap-2">
                      <span className="text-[12px] uppercase tracking-[0.1em] text-[#CE0000] tabular-nums">
                        {collab.capsuleTitle} · {collab.year}
                      </span>
                      <p className="text-[15px] leading-[1.55] text-black">
                        {collab.overview}
                      </p>
                      <span className="text-[12px] uppercase tracking-[0.06em] text-[#595959] pt-2">
                        Mill Partner: {collab.materialPartner}
                      </span>
                    </div>
                    <div className="md:col-span-4 flex flex-col gap-2">
                      <span className="text-[12px] uppercase tracking-[0.1em] text-[#595959]">
                        Key Deliverables
                      </span>
                      <ul className="flex flex-col gap-1.5 text-[14px] text-black">
                        {collab.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-3 flex md:justify-end">
                      <button
                        type="button"
                        onClick={() => onInquireCollab(collab.partner)}
                        className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 text-[13px] uppercase tracking-[0.06em] hover:bg-[#CE0000] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Discuss Similar</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </section>
  );
}

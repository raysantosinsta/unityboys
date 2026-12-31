'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import {
  COLLABORATIONS,
  LOOKBOOK_PLATES,
  STUDIO_MANIFESTO,
  type LookbookCategory,
} from '@/data/nimb';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { LookbookSection } from './LookbookSection';
import { CollabsSection } from './CollabsSection';
import { CalloutsSection } from './CalloutsSection';
import { ContactSection } from './ContactSection';
import { StackedPhotosSection } from './StackedPhotosSection';
import { Footer } from './Footer';
import { EditorialDrawer } from './EditorialDrawer';
import { EditorialImage } from './EditorialImage';

type LookbookFilter = 'All' | LookbookCategory;

export function HomeClient() {
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [lookbookArchiveOpen, setLookbookArchiveOpen] = useState(false);
  const [lookbookFilter, setLookbookFilter] = useState<LookbookFilter>('All');
  const [activePlateId, setActivePlateId] = useState<string | null>(null);

  const [prefillSubject, setPrefillSubject] = useState('General Inquiry');
  const [prefillMessage, setPrefillMessage] = useState('');

  const activePlateIndex = useMemo(
    () => LOOKBOOK_PLATES.findIndex((p) => p.id === activePlateId),
    [activePlateId]
  );
  const activePlate =
    activePlateIndex >= 0 ? LOOKBOOK_PLATES[activePlateIndex] : null;

  useEffect(() => {
    if (!activePlate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        const next = LOOKBOOK_PLATES[(activePlateIndex + 1) % LOOKBOOK_PLATES.length];
        setActivePlateId(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          LOOKBOOK_PLATES[
            (activePlateIndex - 1 + LOOKBOOK_PLATES.length) % LOOKBOOK_PLATES.length
          ];
        setActivePlateId(prev.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePlate, activePlateIndex]);

  const filteredPlates = useMemo(() => {
    if (lookbookFilter === 'All') return LOOKBOOK_PLATES;
    return LOOKBOOK_PLATES.filter((p) => p.category === lookbookFilter);
  }, [lookbookFilter]);

  const jumpToContactWithPrefill = (subject: string, message: string) => {
    setPrefillSubject(subject);
    setPrefillMessage(message);
    setManifestoOpen(false);
    setActivePlateId(null);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col">
        <HeroSection />
        <AboutSection onOpenManifesto={() => setManifestoOpen(true)} />
        <LookbookSection
          plates={LOOKBOOK_PLATES}
          onSelectPlate={(id) => setActivePlateId(id)}
          onOpenArchive={() => setLookbookArchiveOpen(true)}
        />
        <CollabsSection
          collaborations={COLLABORATIONS}
          onInquireCollab={(partner) =>
            jumpToContactWithPrefill(
              `Collaboration Inquiry — ${partner}`,
              `Hi NIMB team, we would like to discuss a creative collaboration inspired by your ${partner} capsule.`
            )
          }
        />
        <CalloutsSection onOpenManifesto={() => setManifestoOpen(true)} />
        <ContactSection
          subject={prefillSubject}
          message={prefillMessage}
          onSubjectChange={setPrefillSubject}
          onMessageChange={setPrefillMessage}
          onClearPrefill={() => {
            setPrefillSubject('General Inquiry');
            setPrefillMessage('');
          }}
        />
        <StackedPhotosSection />
      </main>

      <Footer />

      {/* Studio Manifesto Drawer */}
      <EditorialDrawer
        open={manifestoOpen}
        onClose={() => setManifestoOpen(false)}
        eyebrow="About NIMB"
        title="Studio Manifesto"
        wide
      >
        <div className="flex flex-col gap-10">
          <p className="text-[20px] leading-[1.45] text-black text-pretty">
            {STUDIO_MANIFESTO.origin}
          </p>

          <div className="grid grid-cols-3 gap-6 border-y border-[#E5E5E5] py-6">
            {STUDIO_MANIFESTO.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-[36px] md:text-[44px] leading-none font-bold text-[#CE0000] tabular-nums">
                  {stat.value}
                </span>
                <span className="text-[12px] uppercase tracking-[0.06em] text-[#595959]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col divide-y divide-[#E5E5E5]">
            {STUDIO_MANIFESTO.commitments.map((item) => (
              <div
                key={item.index}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3"
              >
                <span className="sm:col-span-2 text-[14px] font-bold text-[#CE0000] tabular-nums">
                  {item.index}
                </span>
                <div className="sm:col-span-10 flex flex-col gap-1.5">
                  <h3 className="text-[18px] uppercase font-bold text-black">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#595959]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                jumpToContactWithPrefill(
                  'Studio Showroom Appointment',
                  'Hello NIMB, I would like to book a private viewing at the Vancouver showroom.'
                )
              }
              className="inline-flex items-center gap-2 bg-black text-white px-7 py-4 text-[14px] uppercase tracking-[0.06em] hover:bg-[#CE0000] transition-colors cursor-pointer"
            >
              <span>Book Studio Visit</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </EditorialDrawer>

      {/* Lookbook Lightbox Drawer */}
      <EditorialDrawer
        open={Boolean(activePlate)}
        onClose={() => setActivePlateId(null)}
        eyebrow={
          activePlate
            ? `Look Book · Plate ${activePlate.plateNumber} · ${activePlate.season}`
            : 'Look Book'
        }
        title={activePlate?.title || 'Look Book'}
        wide
      >
        {activePlate && (
          <div className="flex flex-col gap-8">
            <EditorialImage
              src={activePlate.image}
              alt={activePlate.alt}
              sizes="(max-width: 768px) 100vw, 720px"
              className="w-full h-[360px] md:h-[440px]"
              imgClassName="object-cover object-top"
              fallbackLabel={activePlate.title}
            />

            <p className="text-[18px] leading-[1.5] text-[#595959]">
              {activePlate.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-[#E5E5E5] py-5 text-[14px]">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#CE0000]">
                  Composition
                </span>
                <span className="text-black">{activePlate.composition}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#CE0000]">
                  Fabric Weight
                </span>
                <span className="text-black tabular-nums">{activePlate.gsm}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#CE0000]">
                  Origin
                </span>
                <span className="text-black">{activePlate.origin}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[12px] uppercase tracking-[0.1em] text-[#595959]">
                Featured Garments
              </span>
              <ul className="flex flex-col divide-y divide-[#E5E5E5]">
                {activePlate.pieces.map((piece, idx) => (
                  <li
                    key={piece}
                    className="py-3 flex items-center justify-between gap-4 text-[15px]"
                  >
                    <span className="text-black">{piece}</span>
                    <span className="text-[12px] text-[#595959] tabular-nums">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
              <span className="text-[12px] uppercase tracking-[0.06em] text-[#595959] pt-2">
                {activePlate.credits}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5E5E5]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      LOOKBOOK_PLATES[
                        (activePlateIndex - 1 + LOOKBOOK_PLATES.length) %
                          LOOKBOOK_PLATES.length
                      ];
                    setActivePlateId(prev.id);
                  }}
                  className="inline-flex items-center gap-2 border border-[#E5E5E5] px-4 py-2.5 text-[13px] uppercase tracking-[0.06em] hover:border-black transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next =
                      LOOKBOOK_PLATES[
                        (activePlateIndex + 1) % LOOKBOOK_PLATES.length
                      ];
                    setActivePlateId(next.id);
                  }}
                  className="inline-flex items-center gap-2 border border-[#E5E5E5] px-4 py-2.5 text-[13px] uppercase tracking-[0.06em] hover:border-black transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  jumpToContactWithPrefill(
                    `Lookbook Inquiry — ${activePlate.title}`,
                    `Hello NIMB, I would like availability and sizing details for Plate ${activePlate.plateNumber} (${activePlate.title}).`
                  )
                }
                className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 text-[13px] uppercase tracking-[0.06em] hover:bg-[#CE0000] transition-colors cursor-pointer"
              >
                <span>Request Look</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </EditorialDrawer>

      {/* Lookbook Archive Drawer */}
      <EditorialDrawer
        open={lookbookArchiveOpen}
        onClose={() => setLookbookArchiveOpen(false)}
        eyebrow="Autumn / Winter 2026"
        title="Complete Lookbook Index"
        wide
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E5E5] pb-5">
            {(['All', 'Outerwear', 'Uniforms', 'Tailoring', 'Street Study'] as LookbookFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setLookbookFilter(cat)}
                  className={`px-4 py-2 text-[12px] uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap ${
                    lookbookFilter === cat
                      ? 'bg-[#CE0000] text-white'
                      : 'bg-[#F7F7F7] text-black hover:bg-black hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="flex flex-col divide-y divide-[#E5E5E5]">
            {filteredPlates.map((plate) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => {
                  setLookbookArchiveOpen(false);
                  setActivePlateId(plate.id);
                }}
                className="py-5 flex items-center justify-between gap-6 text-left group cursor-pointer"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] uppercase tracking-[0.1em] text-[#595959] tabular-nums">
                    Plate {plate.plateNumber} · {plate.category} · {plate.gsm}
                  </span>
                  <span className="text-[22px] uppercase text-black group-hover:text-[#CE0000] transition-colors">
                    {plate.title}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 text-[#595959] group-hover:text-[#CE0000] transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </EditorialDrawer>
    </div>
  );
}

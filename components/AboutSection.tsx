'use client';

import { ABOUT_MEDIA, STUDIO_MANIFESTO } from '@/data/nimb';
import { EditorialImage } from './EditorialImage';

interface AboutSectionProps {
  onOpenManifesto: () => void;
}

export function AboutSection({ onOpenManifesto }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 flex flex-col gap-10 border-t border-[#E5E5E5]"
    >
      <h2 className="unity-display-xl text-[#CE0000] uppercase text-balance">
        Identidade Unity
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-[14px] leading-none uppercase tracking-[0.06em] text-[#CE0000]">
                O Significado
              </span>
              <p className="text-[19px] md:text-[20px] leading-[1.35] text-[#595959] text-pretty">
                {STUDIO_MANIFESTO.purpose}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[14px] leading-none uppercase tracking-[0.06em] text-[#CE0000]">
                Nossa Engrenagem
              </span>
              <p className="text-[19px] md:text-[20px] leading-[1.35] text-[#595959] text-pretty">
                {STUDIO_MANIFESTO.statement}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenManifesto}
              className="inline-flex items-center justify-center bg-black text-white px-7 py-4 text-[15px] leading-none uppercase tracking-[0.06em] hover:bg-[#CE0000] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00000]"
            >
              Nossa História
            </button>
            <a
              href="#lookbook"
              className="inline-flex items-center justify-center border border-[#E5E5E5] text-black px-7 py-4 text-[15px] leading-none uppercase tracking-[0.06em] hover:border-black transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00000]"
            >
              Conheça nossas peças
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={ABOUT_MEDIA.src}
            alt={ABOUT_MEDIA.alt}
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="w-full h-[360px] lg:h-full lg:min-h-[380px]"
            imgClassName="object-cover object-[center_18%]"
            fallbackLabel="Polo Unity Boys"
          />
        </div>
      </div>
    </section>
  );
}

'use client';

interface CalloutsSectionProps {
  onOpenManifesto: () => void;
}

export function CalloutsSection({ onOpenManifesto }: CalloutsSectionProps) {
  return (
    <section
      id="nossa-trajetoria"
      className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 border-t border-[#E5E5E5]"
    >
      <article className="relative bg-[#CE0000] text-white flex flex-col justify-between min-h-[360px] md:min-h-[400px] p-8 md:p-12">
        <div className="flex items-center justify-between border-b border-white/25 pb-4 text-[12px] uppercase tracking-[0.12em]">
          <span>01 · Nossa Trajetória</span>
          <span>1 Ano de História</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-16">
          <div className="flex flex-col gap-4 max-w-xl">
            <span className="text-[14px] leading-none uppercase tracking-[0.08em] text-white/90">
              Antes da marca, um sonho
            </span>
            <h3 className="unity-headline-lg text-white uppercase text-balance">
              Essa conquista é nossa
            </h3>
            <p className="text-[16px] leading-[1.5] text-white/90 max-w-lg">
              Há um ano começávamos a transformar um projeto entre amigos em
              realidade. Obrigado a cada cliente, parceiro, colaborador e amigo
              que acreditou e caminhou junto com a Unity Boys.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenManifesto}
              className="inline-flex items-center justify-center bg-white text-black px-8 py-4 text-[15px] leading-none uppercase tracking-[0.06em] hover:bg-black hover:text-white transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Conheça nossa história
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}

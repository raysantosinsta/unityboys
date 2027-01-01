'use client';

import Image from 'next/image';
import { BRAND_LINKS } from '@/data/nimb';

const FOOTER_LINKS = [
  { href: '#top', label: 'Início' },
  { href: '#about', label: 'Identidade' },
  { href: '#lookbook', label: 'Peças' },
  { href: '#collabs', label: 'Comunidade' },
  { href: '#contact', label: 'Contato' },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-[#E5E5E5] bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <a
          href="#top"
          aria-label="UNITY BOYS — Voltar ao topo"
          className="inline-flex items-center justify-center shrink-0 hover:opacity-85 transition-opacity"
        >
          <Image
            src={BRAND_LINKS.logoSrc}
            alt="Logo UNITY BOYS"
            width={52}
            height={52}
            referrerPolicy="no-referrer"
            className="w-[52px] h-[52px] object-contain mix-blend-multiply"
          />
        </a>
        <nav
          aria-label="Rodapé"
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] leading-none uppercase tracking-[0.06em] text-black hover:text-[#A00000] transition-colors duration-150 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-[12px] uppercase tracking-[0.06em] text-[#595959] whitespace-nowrap">
          © 2026 UNITY BOYS
        </p>
      </div>
    </footer>
  );
}

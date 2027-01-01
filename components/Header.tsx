'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const LEFT_LINKS = [
  { href: '#about', label: 'Identidade' },
  { href: '#lookbook', label: 'Peças' },
];

const RIGHT_LINKS = [
  { href: '#collabs', label: 'Comunidade' },
  { href: '#contact', label: 'Contato' },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="w-full h-1 bg-[#CE0000]" aria-hidden="true" />
      <header className="w-full border-b border-[#E5E5E5] bg-white/95 backdrop-blur-sm sticky top-0 z-40">
        {/* Desktop: 5-column symmetric editorial nav bar */}
        <nav
          aria-label="Principal"
          className="hidden md:grid max-w-7xl mx-auto px-8 py-4 grid-cols-5 items-center gap-4"
        >
          <a
            href="#about"
            className="text-[14px] leading-none uppercase tracking-[0.06em] text-black hover:text-[#A00000] transition-colors duration-150 whitespace-nowrap shrink-0 justify-self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00000]"
          >
            Identidade
          </a>
          <a
            href="#lookbook"
            className="text-[14px] leading-none uppercase tracking-[0.06em] text-black hover:text-[#A00000] transition-colors duration-150 whitespace-nowrap shrink-0 justify-self-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00000]"
          >
            Peças
          </a>
          <a
            href="#top"
            className="text-[22px] lg:text-[26px] leading-none font-bold uppercase tracking-[-0.03em] text-[#CE0000] whitespace-nowrap shrink-0 justify-self-center hover:opacity-85 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00000]"
          >
            UNITY BOYS
          </a>
          <a
            href="#collabs"
            className="text-[14px] leading-none uppercase tracking-[0.06em] text-black hover:text-[#A00000] transition-colors duration-150 whitespace-nowrap shrink-0 justify-self-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00000]"
          >
            Comunidade
          </a>
          <a
            href="#contact"
            className="text-[14px] leading-none uppercase tracking-[0.06em] text-black hover:text-[#A00000] transition-colors duration-150 whitespace-nowrap shrink-0 justify-self-end focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00000]"
          >
            Contato
          </a>
        </nav>

        {/* Mobile: clean single-row bar with menu toggle */}
        <div className="flex md:hidden items-center justify-between px-6 py-3.5">
          <a
            href="#top"
            className="text-[20px] leading-none font-bold uppercase tracking-[-0.03em] text-[#CE0000] whitespace-nowrap shrink-0"
          >
            UNITY BOYS
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center w-11 h-11 text-black hover:text-[#CE0000] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#A00000]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Menu móvel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-t border-[#E5E5E5] bg-white px-6 py-4 flex flex-col divide-y divide-[#E5E5E5]"
            >
              {ALL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 text-[15px] uppercase tracking-[0.06em] text-black hover:text-[#CE0000] transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

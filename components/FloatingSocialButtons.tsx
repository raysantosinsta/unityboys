'use client';

import { Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_LINKS } from '@/data/nimb';

export function FloatingSocialButtons() {
  const whatsappUrl = `https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(
    BRAND_LINKS.whatsappDefaultMessage
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
      aria-label="Atalhos sociais da UNITY BOYS"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2.5"
    >
      <a
        href={BRAND_LINKS.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Seguir a UNITY BOYS no Instagram"
        title="Instagram @unityboys__"
        className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CE0000]"
      >
        <span className="hidden md:inline-block bg-black text-white px-3 py-1.5 text-[12px] uppercase tracking-[0.08em] opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
          Instagram
        </span>
        <span className="flex items-center justify-center w-12 h-12 rounded-full bg-black text-white shadow-lg border border-white/15 group-hover:bg-[#CE0000] transition-colors duration-150">
          <Instagram className="w-5 h-5" aria-hidden="true" />
        </span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a UNITY BOYS no WhatsApp"
        title="WhatsApp UNITY BOYS"
        className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <span className="hidden md:inline-block bg-[#15803D] text-white px-3 py-1.5 text-[12px] uppercase tracking-[0.08em] opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
          WhatsApp
        </span>
        <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#16A34A] text-white shadow-lg border border-white/15 group-hover:bg-[#15803D] transition-colors duration-150">
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </span>
      </a>
    </motion.div>
  );
}

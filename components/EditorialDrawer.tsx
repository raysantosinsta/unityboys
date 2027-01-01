'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface EditorialDrawerProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  wide?: boolean;
  children: React.ReactNode;
}

export function EditorialDrawer({
  open,
  onClose,
  eyebrow,
  title,
  wide = false,
  children,
}: EditorialDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 h-full w-full ${
              wide ? 'max-w-3xl' : 'max-w-xl'
            } bg-white border-l border-[#E5E5E5] flex flex-col overflow-hidden`}
          >
            <div className="w-full h-1 bg-[#CE0000] shrink-0" aria-hidden="true" />
            <div className="flex items-start justify-between gap-6 px-6 md:px-10 py-6 border-b border-[#E5E5E5] shrink-0">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] uppercase tracking-[0.12em] text-[#CE0000]">
                  {eyebrow}
                </span>
                <h2 className="text-[24px] md:text-[30px] font-bold leading-tight tracking-[-0.03em] uppercase text-black">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar painel"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#E5E5E5] text-black hover:bg-black hover:text-white hover:border-black transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

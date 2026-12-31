'use client';

const FOOTER_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#collabs', label: 'Collabs' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-[#E5E5E5] bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <a
          href="#top"
          className="text-[32px] leading-none font-bold uppercase tracking-[-0.04em] text-[#CE0000] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
        >
          NIMB
        </a>
        <nav
          aria-label="Footer"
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
          © 2026 NIMB Collective
        </p>
      </div>
    </footer>
  );
}

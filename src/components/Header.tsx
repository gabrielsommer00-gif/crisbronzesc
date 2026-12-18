import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  customLogoUrl?: string;
}

const NAV_LINKS = [
  { label: 'Experiências', href: '#experiencias' },
  { label: 'Combos', href: '#combos' },
  { label: 'Boutique', href: '#boutique' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#localizacao' },
];

export const Header: React.FC<HeaderProps> = ({ customLogoUrl }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isLightHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E9DED0] shadow-[0_6px_24px_-16px_rgba(43,26,28,0.16)]'
          : 'bg-gradient-to-b from-[#1B0206]/80 via-[#1B0206]/35 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="rounded-md whitespace-nowrap shrink-0"
          aria-label="Cris Bronze — Início"
        >
          <BrandMark
            variant={isLightHeader ? 'dark' : 'light'}
            customLogoUrl={customLogoUrl}
            size="sm"
          />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className={`hidden md:flex items-center gap-7 text-sm font-medium transition-colors duration-200 ${
            isLightHeader ? 'text-[#2B1A1C]/80' : 'text-white/90'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C58A32] after:transition-all after:duration-200 hover:after:w-full ${
                isLightHeader ? 'hover:text-[#650817]' : 'hover:text-[#F5D28B]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#agendamento"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] ${
              isLightHeader
                ? 'bg-[#650817] text-white hover:bg-[#46040F] shadow-[0_6px_16px_-8px_rgba(101,8,23,0.45)]'
                : 'bg-[#650817]/90 text-white border border-[#E5B869]/55 hover:bg-[#7E1124]'
            }`}
          >
            Agendar Horário
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors ${
              isLightHeader
                ? 'text-[#650817] hover:bg-[#E9DED0]/60'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="md:hidden bg-white border-t border-[#E9DED0] px-5 pt-3 pb-6 space-y-1 shadow-[0_18px_36px_-18px_rgba(43,26,28,0.18)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[46px] text-[15px] font-medium text-[#2B1A1C] hover:text-[#650817] border-b border-[#F5F0E9] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="#agendamento"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full min-h-[48px] px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase bg-[#650817] text-white rounded-full hover:bg-[#46040F] transition-colors"
            >
              Agendar Horário
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

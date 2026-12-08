import { useEffect, useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/agroshopping';

interface HeaderProps {
  isSolid: boolean;
}

export function Header({ isSolid }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-300 ease-out ${
          isSolid
            ? 'bg-[#102719]/96 border-b border-[#F6F3E9]/10 py-3'
            : 'bg-gradient-to-b from-[#0A1910]/75 via-[#0A1910]/30 to-transparent border-b border-transparent py-4 md:py-5'
        }`}
        style={{ paddingTop: 'max(env(safe-area-inset-top), 0.75rem)' }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo oficial */}
          <a
            href="#inicio"
            className="link-focus group flex items-center gap-3 rounded-sm"
            aria-label={`${COMPANY.name} — Início`}
          >
            <img
              src="/media/logo-agroshopping.webp"
              alt={`Logo ${COMPANY.name}`}
              width={44}
              height={44}
              className="h-10 w-10 rounded-full object-cover ring-1 ring-[#F2C230]/40 sm:h-11 sm:w-11"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-extrabold tracking-[-0.02em] text-[#F6F3E9] sm:text-lg">
                {COMPANY.name}
              </span>
              <span className="mt-0.5 text-[11px] font-medium tracking-[0.02em] text-[#F2C230]/95">
                {COMPANY.slogan}
              </span>
            </div>
          </a>

          {/* Navegação desktop */}
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-focus relative py-1 text-sm font-medium text-[#F6F3E9]/88 transition-colors duration-200 hover:text-[#F2C230]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden md:flex">
            <a
              href="#localizacao"
              className="btn-tactile btn-primary-gold inline-flex items-center gap-2 rounded-sm bg-[#F2C230] px-4 py-2.5 text-sm font-bold text-[#102719]"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Visite nossa loja</span>
            </a>
          </div>

          {/* Botão menu mobile (área de toque mínima 44x44) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F6F3E9]/20 bg-[#102719]/50 text-[#F6F3E9] md:hidden"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Overlay + Drawer Mobile */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 md:hidden ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-[#07120B]/70 transition-opacity duration-250 ease-out ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <nav
          aria-label="Menu mobile"
          className={`mobile-drawer absolute inset-y-0 right-0 flex w-[84vw] max-w-xs flex-col justify-between bg-[#102719] px-6 pb-8 pt-24 text-[#F6F3E9] shadow-2xl ${
            menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
          }`}
          style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 2rem)' }}
        >
          <div className="flex flex-col divide-y divide-[#F6F3E9]/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="link-focus font-display py-4 text-xl font-bold tracking-[-0.02em] text-[#F6F3E9] transition-colors hover:text-[#F2C230]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="space-y-4 border-t border-[#F6F3E9]/12 pt-6">
            <a
              href="#localizacao"
              onClick={() => setMenuOpen(false)}
              className="btn-tactile btn-primary-gold flex w-full items-center justify-center gap-2 rounded-sm bg-[#F2C230] px-5 py-3.5 text-sm font-bold text-[#102719]"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Visite nossa loja</span>
            </a>
            <p className="text-xs leading-relaxed text-[#F6F3E9]/70">
              {COMPANY.addressLine1} · {COMPANY.neighborhood}
              <br />
              {COMPANY.cityState}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}

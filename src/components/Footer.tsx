import { Instagram, MapPin } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/agroshopping';

export function Footer() {
  return (
    <footer className="border-t border-[#F6F3E9]/10 bg-[#0B1B11] text-[#F6F3E9]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Marca */}
          <div className="md:col-span-5">
            <a href="#inicio" className="link-focus inline-flex items-center gap-3.5 rounded-sm">
              <img
                src="/media/logo-agroshopping.webp"
                alt={`Logo ${COMPANY.name}`}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover ring-1 ring-[#F2C230]/35"
              />
              <div>
                <p className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#F6F3E9]">
                  {COMPANY.name}
                </p>
                <p className="text-xs font-medium text-[#F2C230]">{COMPANY.slogan}</p>
              </div>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#F6F3E9]/70">
              {COMPANY.addressLine1} · {COMPANY.neighborhood}
              <br />
              {COMPANY.cityState} · {COMPANY.zipCode}
            </p>
          </div>

          {/* Navegação resumida */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-[0.16em] text-[#F6F3E9]/50 uppercase">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-focus text-[#F6F3E9]/80 transition-colors hover:text-[#F2C230]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Canais confirmados */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-[0.16em] text-[#F6F3E9]/50 uppercase">
              Encontre a Agroshopping
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-focus inline-flex items-center gap-2 text-[#F6F3E9]/82 transition-colors hover:text-[#F2C230]"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#F2C230]" aria-hidden="true" />
                  <span>Ver localização no Google Maps</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-focus inline-flex items-center gap-2 text-[#F6F3E9]/82 transition-colors hover:text-[#F2C230]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#F2C230]" aria-hidden="true" />
                  <span>{COMPANY.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Assinatura inferior */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F6F3E9]/10 pt-6 text-xs text-[#F6F3E9]/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY.name} — {COMPANY.cityState}.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href={COMPANY.newneoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-focus font-semibold text-[#F6F3E9]/80 transition-colors hover:text-[#F2C230]"
            >
              NEWNEO
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

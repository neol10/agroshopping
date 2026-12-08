import { MapPin, Navigation, Instagram } from 'lucide-react';
import { COMPANY } from '../data/agroshopping';

export function LocationSection() {
  return (
    <section
      id="localizacao"
      className="relative border-t border-[#102719]/10 bg-[#ECE7D8]/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Informações de endereço */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.18em] text-[#285C32] uppercase">
              Localização
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#102719] sm:text-4xl lg:text-5xl">
              Estamos pertinho de você.
            </h2>

            <address className="mt-8 not-italic">
              <p className="font-display text-xl font-bold text-[#102719]">{COMPANY.name}</p>
              <p className="mt-2 text-base leading-relaxed text-[#4A574D] sm:text-lg">
                {COMPANY.addressLine1}
                <br />
                {COMPANY.neighborhood}
                <br />
                {COMPANY.cityState}
                <br />
                <span className="text-sm text-[#4A574D]/85">{COMPANY.zipCode}</span>
              </p>
            </address>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile btn-primary-forest inline-flex items-center gap-2.5 rounded-sm bg-[#102719] px-6 py-3.5 text-sm font-bold text-[#F6F3E9]"
              >
                <Navigation className="h-4 w-4 text-[#F2C230]" aria-hidden="true" />
                <span>Como chegar</span>
              </a>

              <a
                href={COMPANY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile btn-outline-dark inline-flex items-center gap-2 rounded-sm border border-[#102719]/25 px-5 py-3.5 text-sm font-bold text-[#102719]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{COMPANY.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Cartão editorial de localização leve (sem iframe pesado do Google Maps) */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#102719]/15 bg-[#102719] p-8 text-[#F6F3E9] sm:p-10">
              {/* Malha cartográfica sutil em SVG para identidade de mapa leve */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern id="agro-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                    <path
                      d="M 44 0 L 0 0 0 44"
                      fill="none"
                      stroke="#F6F3E9"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#agro-grid)" />
              </svg>

              <div className="relative z-10 flex flex-col justify-between gap-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#F2C230] text-[#102719]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[0.16em] text-[#F2C230] uppercase">
                        Ponto de referência
                      </p>
                      <p className="font-display text-lg font-bold text-[#F6F3E9]">
                        {COMPANY.neighborhood} · {COMPANY.city}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-y border-[#F6F3E9]/14 py-6">
                  <p className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[#F6F3E9] sm:text-3xl">
                    {COMPANY.addressLine1}
                  </p>
                  <p className="mt-2 text-sm text-[#F6F3E9]/75">
                    {COMPANY.neighborhood}, {COMPANY.cityState} — {COMPANY.zipCode}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-[#F6F3E9]/65">
                    Abra a rota direta no Google Maps
                  </span>
                  <a
                    href={COMPANY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile btn-primary-gold inline-flex items-center justify-center gap-2 rounded-sm bg-[#F2C230] px-5 py-2.5 text-sm font-bold text-[#102719]"
                  >
                    <span>Abrir no Google Maps</span>
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

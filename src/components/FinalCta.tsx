import { Instagram, MapPin } from 'lucide-react';
import { COMPANY } from '../data/agroshopping';

export function FinalCta() {
  return (
    <section className="relative bg-[#102719] py-24 text-[#F6F3E9] sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#F2C230]" aria-hidden="true" />
            <p className="text-xs font-bold tracking-[0.2em] text-[#F2C230] uppercase">
              {COMPANY.name}
            </p>
          </div>

          <h2 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F6F3E9] sm:text-5xl lg:text-6xl">
            Quem ama, cuida.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#F6F3E9]/82 sm:text-xl">
            Conheça a Agroshopping, o shopping do seu pet em Engenheiro Coelho.
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={COMPANY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile btn-primary-gold inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#F2C230] px-7 py-4 text-sm font-bold text-[#102719]"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Visite nossa loja</span>
            </a>

            <a
              href={COMPANY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile btn-outline-light inline-flex items-center justify-center gap-2.5 rounded-sm border border-[#F6F3E9]/30 px-7 py-4 text-sm font-bold text-[#F6F3E9]"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Conheça nosso Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

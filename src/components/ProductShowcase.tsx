import { ArrowUpRight } from 'lucide-react';
import { COMPANY, PRODUCT_CATEGORIES } from '../data/agroshopping';

export function ProductShowcase() {
  return (
    <section
      id="produtos"
      className="relative border-t border-[#102719]/10 bg-[#ECE7D8]/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cabeçalho lateral fixo na leitura */}
          <div className="lg:col-span-4">
            <p className="text-xs font-bold tracking-[0.18em] text-[#285C32] uppercase">
              O que você encontra
            </p>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#102719] sm:text-4xl">
              Tudo para o bem-estar do seu animal e da sua rotina.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4A574D]">
              Da alimentação diária aos acessórios e cuidados agropecuários, cada setor da loja foi
              organizado para facilitar a sua visita.
            </p>
            <div className="mt-8">
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-focus inline-flex items-center gap-1.5 border-b border-[#102719]/35 pb-1 text-sm font-bold text-[#102719] transition-colors hover:border-[#285C32] hover:text-[#285C32]"
              >
                <span>Visitar a loja em Engenheiro Coelho</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Lista editorial tipográfica com divisórias discretas */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#102719]/14 border-y border-[#102719]/14">
              {PRODUCT_CATEGORIES.map((category, index) => (
                <li
                  key={category.id}
                  className="editorial-row group grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-8"
                >
                  <span className="font-display text-xs font-bold tracking-[0.16em] text-[#285C32] sm:col-span-2">
                    0{index + 1}
                  </span>

                  <div className="sm:col-span-7">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#102719] sm:text-2xl">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A574D] sm:text-base">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 sm:col-span-3 sm:justify-end sm:pt-0">
                    <span className="text-xs font-semibold tracking-[0.06em] text-[#182019]/70 uppercase">
                      {category.detail}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

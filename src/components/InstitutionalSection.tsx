import { ArrowDownRight } from 'lucide-react';
import { COMPANY } from '../data/agroshopping';

export function InstitutionalSection() {
  return (
    <section
      id="institucional"
      className="surface-editorial relative border-t border-[#102719]/10 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          {/* Coluna principal assimétrica */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#285C32]" aria-hidden="true" />
              <p className="text-xs font-bold tracking-[0.18em] text-[#285C32] uppercase">
                AGROSHOPPING — ENGENHEIRO COELHO
              </p>
            </div>

            <h2 className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#102719] sm:text-5xl lg:text-6xl">
              O cuidado começa aqui.
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#4A574D] sm:text-xl">
              Um espaço dedicado a quem ama e cuida dos animais. Conheça a Agroshopping e encontre
              produtos para o dia a dia do seu pet.
            </p>

            <div className="mt-9">
              <a
                href="#nossa-loja"
                className="btn-tactile btn-primary-forest inline-flex items-center gap-2.5 rounded-sm bg-[#102719] px-6 py-3.5 text-sm font-bold text-[#F6F3E9]"
              >
                <span>Conheça nossa loja</span>
                <ArrowDownRight className="h-4 w-4 text-[#F2C230]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bloco editorial lateral com a identidade oficial */}
          <div className="lg:col-span-5">
            <div className="border-l-2 border-[#285C32]/30 pl-6 sm:pl-8">
              <div className="flex items-center gap-4">
                <img
                  src="/media/logo-agroshopping.webp"
                  alt={`Marca oficial ${COMPANY.name}`}
                  width={68}
                  height={68}
                  loading="lazy"
                  className="h-16 w-16 rounded-full object-cover ring-1 ring-[#102719]/15"
                />
                <div>
                  <p className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#102719]">
                    {COMPANY.name}
                  </p>
                  <p className="text-sm font-medium text-[#285C32]">{COMPANY.slogan}</p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#4A574D]">
                Agropecuária, casa de ração e produtos para animais no coração do Jardim do Sol,
                unindo atendimento próximo e cuidado verdadeiro com quem faz parte da sua rotina.
              </p>

              <div className="mt-6 border-t border-[#102719]/12 pt-4 text-xs font-medium text-[#182019]/80">
                {COMPANY.addressLine1} · {COMPANY.neighborhood} · {COMPANY.cityState}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

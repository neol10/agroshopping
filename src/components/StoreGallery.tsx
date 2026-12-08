import { STORE_GALLERY } from '../data/agroshopping';

export function StoreGallery() {
  return (
    <section
      id="nossa-loja"
      className="surface-editorial relative border-t border-[#102719]/10 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Cabeçalho editorial */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#102719]/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#285C32] uppercase">
              Nossa loja
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#102719] sm:text-4xl lg:text-5xl">
              Conheça nosso espaço.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#4A574D] sm:text-base">
            Registros reais da Agroshopping em Engenheiro Coelho — fachada, corredores de rações e
            setores organizados para receber você.
          </p>
        </div>

        {/* Galeria compacta e proporcional às dimensões reais das fotografias (sem ampliar excessivamente) */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 justify-items-center gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {STORE_GALLERY.map((photo) => (
            <figure
              key={photo.src}
              className="gallery-figure w-full max-w-[294px]"
            >
              <div className="overflow-hidden border border-[#102719]/12 bg-[#ECE7D8] p-2">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#102719]/5">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out"
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-xs font-medium leading-snug text-[#4A574D]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

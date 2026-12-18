import { useState } from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { COMPANY, PRODUCT_CATEGORIES } from '../data/agroshopping';
import {
  CatalogProduct,
  DEMO_CATALOG_PRODUCTS,
  PetSector,
  formatBRL,
} from '../data/catalog';
import { ProductDetailModal } from './ProductDetailModal';
import { DemoCartDrawer, DemoCartItem } from './DemoCartDrawer';

type SectorFilter = 'todos' | PetSector;

const FILTER_OPTIONS: { value: SectorFilter; label: string }[] = [
  { value: 'todos', label: 'Todos os setores' },
  { value: 'cachorro', label: 'Cães' },
  { value: 'gato', label: 'Gatos' },
];

export function ProductShowcase() {
  const [activeSector, setActiveSector] = useState<SectorFilter>('todos');
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);
  const [cartItems, setCartItems] = useState<DemoCartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts =
    activeSector === 'todos'
      ? DEMO_CATALOG_PRODUCTS
      : DEMO_CATALOG_PRODUCTS.filter((item) => item.sector === activeSector);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: CatalogProduct, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item,
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  return (
    <section
      id="produtos"
      className="relative border-t border-[#102719]/10 bg-[#ECE7D8]/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Parte 1: Lista editorial dos setores da loja */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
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

        {/* Parte 2: Catálogo Interativo Demonstrativo (Cães e Gatos) */}
        <div className="mt-20 border-t border-[#102719]/14 pt-16 sm:mt-24 sm:pt-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-[0.18em] text-[#285C32] uppercase">
                Catálogo demonstrativo · Loja online integrável
              </p>
              <h3 className="font-display mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#102719] sm:text-4xl">
                Explore produtos para cães e gatos.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A574D] sm:text-base">
                Clique em qualquer item para visualizar as fotos do produto, conferir os detalhes e
                testar a experiência de sacola.
              </p>
            </div>

            {/* Filtros por setor + acesso à sacola */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Filtrar produtos por setor"
                className="inline-flex border border-[#102719]/16 bg-[#F6F3E9] p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeSector === option.value;
                  return (
                    <button
                      key={option.value}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveSector(option.value)}
                      className={`btn-tactile px-4 py-2 text-xs font-bold tracking-[0.04em] transition-colors ${
                        isActive
                          ? 'bg-[#102719] text-[#F6F3E9]'
                          : 'text-[#4A574D] hover:text-[#102719]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="btn-tactile inline-flex items-center gap-2 border border-[#102719]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#102719] hover:border-[#285C32]"
              >
                <ShoppingBag className="h-4 w-4 text-[#285C32]" aria-hidden="true" />
                <span>Sacola</span>
                {cartCount > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-[#F2C230] px-1.5 text-[11px] font-extrabold text-[#102719]">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Grade limpa de produtos */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col border border-[#102719]/12 bg-[#F6F3E9] transition-colors duration-200 hover:border-[#285C32]/50"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="link-focus flex flex-1 flex-col text-left"
                >
                  {/* Moldura branca limpa com crossfade suave para a 2ª foto no hover */}
                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden border-b border-[#102719]/10 bg-white p-6">
                    <span className="absolute left-3.5 top-3.5 text-[11px] font-bold tracking-[0.12em] text-[#285C32] uppercase">
                      {product.sectorLabel}
                    </span>

                    <img
                      src={product.images[0]}
                      alt={product.name}
                      width={235}
                      height={235}
                      loading="lazy"
                      decoding="async"
                      className="h-[195px] w-[195px] object-contain transition-opacity duration-300 ease-out group-hover:opacity-0"
                    />
                    <img
                      src={product.images[1]}
                      alt=""
                      aria-hidden="true"
                      width={235}
                      height={235}
                      loading="lazy"
                      decoding="async"
                      className="pointer-events-none absolute h-[195px] w-[195px] object-contain opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                    />
                  </div>

                  {/* Informações do produto */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold text-[#4A574D]">
                        {product.brand} · {product.weight}
                      </p>
                      <h4 className="font-display mt-1.5 text-base font-bold leading-snug tracking-[-0.015em] text-[#102719]">
                        {product.shortName}
                      </h4>
                    </div>

                    <div className="mt-5 flex items-end justify-between border-t border-[#102719]/10 pt-4">
                      <div>
                        <p className="text-[10px] font-medium tracking-[0.06em] text-[#4A574D] uppercase">
                          Valor demo
                        </p>
                        <p className="font-display text-lg font-extrabold text-[#102719]">
                          {formatBRL(product.price)}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#285C32] transition-transform duration-200 group-hover:translate-x-0.5">
                        <span>Ver produto</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de Detalhes do Produto */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartCount}
      />

      {/* Sacola Lateral Demonstrativa */}
      <DemoCartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClear={() => setCartItems([])}
      />
    </section>
  );
}

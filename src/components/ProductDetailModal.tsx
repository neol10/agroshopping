import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { CatalogProduct, formatBRL } from '../data/catalog';
import { COMPANY } from '../data/agroshopping';

interface ProductDetailModalProps {
  product: CatalogProduct | null;
  onClose: () => void;
  onAddToCart: (product: CatalogProduct, quantity: number) => void;
  onOpenCart: () => void;
  cartCount: number;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onOpenCart,
  cartCount,
}: ProductDetailModalProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setQuantity(1);
    setJustAdded(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveImage((prev) => (prev + 1) % product.images.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#07120B]/72 backdrop-blur-[2px] transition-opacity duration-200"
      />

      {/* Container do modal (transform-origin: center conforme padrão de modal) */}
      <div className="relative z-10 max-h-[92svh] w-full max-w-4xl overflow-y-auto border border-[#102719]/15 bg-[#F6F3E9] text-[#182019] shadow-2xl">
        {/* Barra superior com breadcrumb e botão fechar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#102719]/10 bg-[#F6F3E9]/96 px-5 py-3.5 backdrop-blur-sm sm:px-8">
          <nav
            aria-label="Caminho do produto"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4A574D]"
          >
            <span>Catálogo</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#285C32]">{product.sectorLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#102719]">{product.subcategory}</span>
          </nav>

          <div className="flex items-center gap-2">
            {cartCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-sm border border-[#102719]/20 bg-white px-3 py-1.5 text-xs font-bold text-[#102719]"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#285C32]" aria-hidden="true" />
                <span>Sacola ({cartCount})</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do produto"
              className="btn-tactile inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#102719]/15 bg-white text-[#102719] hover:border-[#102719]/40"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Corpo principal em 2 colunas (referência visual limpa adaptada à Agroshopping) */}
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
          {/* Coluna esquerda: Galeria com as 2 fotos reais do produto */}
          <div className="lg:col-span-6">
            <div className="relative flex aspect-square flex-col items-center justify-center border border-[#102719]/10 bg-white p-6 sm:p-8">
              <span className="absolute right-3.5 top-3.5 rounded-sm bg-[#F6F3E9] px-2.5 py-1 text-[11px] font-medium text-[#4A574D]">
                Imagens ilustrativas
              </span>

              <img
                src={product.images[activeImage]}
                alt={`${product.name} — foto ${activeImage + 1}`}
                width={235}
                height={235}
                className="h-[220px] w-[220px] object-contain transition-opacity duration-200 sm:h-[235px] sm:w-[235px]"
              />

              {/* Setas discretas para alternar entre as 2 fotos */}
              <button
                type="button"
                onClick={() =>
                  setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length)
                }
                aria-label="Foto anterior"
                className="btn-tactile absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm border border-[#102719]/12 bg-[#F6F3E9]/90 text-[#102719] hover:bg-[#ECE7D8]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setActiveImage((prev) => (prev + 1) % product.images.length)}
                aria-label="Próxima foto"
                className="btn-tactile absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm border border-[#102719]/12 bg-[#F6F3E9]/90 text-[#102719] hover:bg-[#ECE7D8]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Indicadores (dots) */}
              <div className="absolute bottom-4 flex items-center gap-2">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Ver foto ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      activeImage === index
                        ? 'w-5 bg-[#102719]'
                        : 'w-2 bg-[#102719]/25 hover:bg-[#102719]/45'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Miniaturas clicáveis das 2 fotos */}
            <div className="mt-3 flex items-center gap-3">
              {product.images.map((imgSrc, index) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`btn-tactile flex h-18 w-18 items-center justify-center border bg-white p-1.5 ${
                    activeImage === index
                      ? 'border-[#285C32] ring-1 ring-[#285C32]'
                      : 'border-[#102719]/12 opacity-75 hover:opacity-100'
                  }`}
                  aria-label={`Selecionar miniatura ${index + 1}`}
                >
                  <img
                    src={imgSrc}
                    alt=""
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
              <p className="ml-auto text-xs text-[#4A574D]">
                Foto {activeImage + 1} de {product.images.length}
              </p>
            </div>
          </div>

          {/* Coluna direita: Detalhes, preço de demonstração e ação de compra */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A574D]">
                <span className="font-bold tracking-[0.12em] text-[#285C32] uppercase">
                  {product.brand}
                </span>
                <span aria-hidden="true">·</span>
                <span>Cód. {product.code}</span>
                <span aria-hidden="true">·</span>
                <span>{product.weight}</span>
              </div>

              <h2
                id="product-modal-title"
                className="font-display mt-2.5 text-2xl font-extrabold leading-[1.16] tracking-[-0.02em] text-[#102719] sm:text-3xl"
              >
                {product.name}
              </h2>

              {/* Bloco de preço demonstrativo */}
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-y border-[#102719]/12 py-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-[#4A574D] uppercase">
                    Valor demonstrativo
                  </p>
                  <p className="font-display mt-1 text-3xl font-extrabold tracking-[-0.02em] text-[#102719]">
                    {formatBRL(product.price)}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs font-medium text-[#4A574D]">Clube / recorrência (demo)</p>
                  <p className="font-display mt-0.5 text-xl font-extrabold text-[#285C32]">
                    {formatBRL(product.clubPrice)}
                  </p>
                </div>
              </div>

              {/* Seletor de quantidade */}
              <div className="mt-5">
                <label className="mb-2 block text-xs font-semibold text-[#4A574D]">
                  Quantidade
                </label>
                <div className="flex h-12 items-center justify-between border border-[#102719]/20 bg-white px-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Diminuir quantidade"
                    className="btn-tactile flex h-9 w-9 items-center justify-center text-[#102719] hover:bg-[#F6F3E9]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <span className="font-display text-base font-bold text-[#102719]">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Aumentar quantidade"
                    className="btn-tactile flex h-9 w-9 items-center justify-center text-[#102719] hover:bg-[#F6F3E9]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Botão principal Adicionar à sacola */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`btn-tactile flex w-full items-center justify-center gap-2.5 rounded-sm px-6 py-4 text-sm font-bold ${
                    justAdded
                      ? 'bg-[#285C32] text-[#F6F3E9]'
                      : 'btn-primary-forest bg-[#102719] text-[#F6F3E9]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4 text-[#F2C230]" aria-hidden="true" />
                      <span>Adicionado à sacola ({formatBRL(product.price * quantity)})</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4 text-[#F2C230]" aria-hidden="true" />
                      <span>Adicionar à sacola · {formatBRL(product.price * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Aviso de retirada na loja física */}
              <div className="mt-3.5 border border-[#102719]/10 bg-[#ECE7D8]/65 px-4 py-3.5 text-center text-xs text-[#4A574D]">
                <p>Quer comprar o produto na loja física em Engenheiro Coelho?</p>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-focus mt-1 inline-flex items-center gap-1 font-bold text-[#102719] underline decoration-[#285C32]/50 underline-offset-4 hover:text-[#285C32]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#285C32]" aria-hidden="true" />
                  <span>{COMPANY.addressLine1} — Ver rota no mapa</span>
                </a>
              </div>

              {/* Descrição e destaques */}
              <div className="mt-6 border-t border-[#102719]/10 pt-5">
                <p className="text-xs font-bold tracking-[0.14em] text-[#285C32] uppercase">
                  Sobre o produto
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4A574D]">{product.description}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#182019]/85">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#285C32]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 border-t border-[#102719]/10 pt-3 text-[11px] leading-relaxed text-[#4A574D]/85">
              * Item exibido como demonstração comercial de catálogo integrável com loja online.
              Preços e disponibilidade ilustrativos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

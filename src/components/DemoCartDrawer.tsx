import { useEffect } from 'react';
import { MapPin, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CatalogProduct, formatBRL } from '../data/catalog';
import { COMPANY } from '../data/agroshopping';

export interface DemoCartItem {
  product: CatalogProduct;
  quantity: number;
}

interface DemoCartDrawerProps {
  open: boolean;
  items: DemoCartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClear: () => void;
}

export function DemoCartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClear,
}: DemoCartDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#07120B]/65 transition-opacity duration-250 ease-out ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Sacola de demonstração"
        className={`mobile-drawer absolute inset-y-0 right-0 flex w-[92vw] max-w-md flex-col bg-[#F6F3E9] text-[#182019] shadow-2xl ${
          open ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b border-[#102719]/12 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#285C32]" aria-hidden="true" />
            <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#102719]">
              Sacola ({totalCount})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="btn-tactile inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#102719]/15 bg-white text-[#102719]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Lista de itens */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-8 w-8 text-[#102719]/25" aria-hidden="true" />
              <p className="font-display mt-3 text-base font-bold text-[#102719]">
                Sua sacola demonstrativa está vazia
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#4A574D]">
                Clique em qualquer produto de Cães ou Gatos no catálogo para testar a experiência de
                compra integrada.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#102719]/10">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center border border-[#102719]/10 bg-white p-1.5">
                    <img
                      src={product.images[0]}
                      alt={product.shortName}
                      width={72}
                      height={72}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.08em] text-[#285C32] uppercase">
                          {product.sectorLabel}
                        </p>
                        <p className="font-display text-sm font-bold leading-snug text-[#102719]">
                          {product.shortName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remover ${product.shortName}`}
                        className="btn-tactile p-1 text-[#4A574D] hover:text-[#102719]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#102719]/18 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label="Diminuir quantidade"
                          className="btn-tactile flex h-7 w-7 items-center justify-center text-[#102719]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#102719]">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label="Aumentar quantidade"
                          className="btn-tactile flex h-7 w-7 items-center justify-center text-[#102719]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="font-display text-sm font-extrabold text-[#102719]">
                        {formatBRL(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Rodapé da sacola */}
        {items.length > 0 && (
          <div className="border-t border-[#102719]/12 bg-[#ECE7D8]/70 px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#4A574D]">Subtotal demonstrativo</span>
              <span className="font-display text-2xl font-extrabold text-[#102719]">
                {formatBRL(subtotal)}
              </span>
            </div>

            <div className="mt-4 rounded-sm border border-[#285C32]/25 bg-white/80 p-3 text-xs leading-relaxed text-[#4A574D]">
              <strong className="text-[#102719]">Demonstração comercial:</strong> este fluxo mostra
              como o catálogo e a compra online podem ser integrados ao site da Agroshopping com
              pagamento e retirada em loja.
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile btn-primary-forest flex w-full items-center justify-center gap-2 rounded-sm bg-[#102719] px-5 py-3.5 text-sm font-bold text-[#F6F3E9]"
              >
                <MapPin className="h-4 w-4 text-[#F2C230]" aria-hidden="true" />
                <span>Visitar a loja física</span>
              </a>
              <button
                type="button"
                onClick={onClear}
                className="btn-tactile text-center text-xs font-semibold text-[#4A574D] underline underline-offset-4 hover:text-[#102719]"
              >
                Limpar sacola demonstrativa
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

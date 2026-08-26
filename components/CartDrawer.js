"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CheckoutModal from "@/components/CheckoutModal";

const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);

export default function CartDrawer() {
  const { items, isOpen, subtotal, closeCart, removeItem, setQty, clearCart } =
    useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (!isOpen && !checkoutOpen) return null;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            aria-label="Cerrar carrito"
            onClick={closeCart}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <aside className="relative flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-asphalt-light">
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <p className="font-display text-lg font-semibold text-ink">
                Tu carrito
              </p>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar"
                className="text-steel-text hover:text-ink"
              >
                ✕
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center text-steel-text">
                <p className="font-display text-xl text-ink">
                  Tu carrito está vacío
                </p>
                <p className="text-sm">
                  Agrega cascos, guantes o accesorios desde el catálogo.
                </p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <ul className="flex flex-col gap-4">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-3">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-sm bg-steel">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-ink">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Quitar ${item.name}`}
                            className="text-xs text-steel-text hover:text-rider-orange"
                          >
                            Quitar
                          </button>
                        </div>
                        <p className="text-xs text-steel-text">
                          {formatCOP(item.price)}
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setQty(item.id, item.qty - 1)}
                            className="h-6 w-6 rounded-sm border border-white/10 text-sm text-ink hover:border-rider-orange/50"
                            aria-label={`Reducir cantidad de ${item.name}`}
                          >
                            −
                          </button>
                          <span className="w-5 text-center text-sm text-ink">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(item.id, item.qty + 1)}
                            className="h-6 w-6 rounded-sm border border-white/10 text-sm text-ink hover:border-rider-orange/50"
                            aria-label={`Aumentar cantidad de ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-6 text-xs text-steel-text underline decoration-dotted hover:text-rider-orange"
                >
                  Vaciar carrito
                </button>
              </div>
            )}

            {items.length > 0 && (
              <div className="border-t border-white/5 px-5 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm text-steel-text">Subtotal</span>
                  <span className="font-display text-xl font-bold text-ink">
                    {formatCOP(subtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-rider-orange py-3 text-sm font-semibold uppercase tracking-wide text-asphalt hover:bg-rider-yellow"
                >
                  Pagar con QR
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <CheckoutModal
          items={items}
          subtotal={subtotal}
          onClose={() => setCheckoutOpen(false)}
          onPaid={() => {
            clearCart();
            setCheckoutOpen(false);
            closeCart();
          }}
        />
      )}
    </>
  );
}

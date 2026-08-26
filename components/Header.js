"use client";

import { useCart } from "@/context/CartContext";

export default function Header() {
  const { count, toggleCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-asphalt/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-jmc.jpeg"
            alt="JMC Repuestos y Suministros"
            className="h-12 w-12 rounded-sm object-cover"
          />
          <span className="font-display text-lg font-bold leading-tight tracking-wide text-ink">
            JMC <span className="text-rider-orange">Repuestos</span>
            <br />
            <span className="text-xs font-medium tracking-wider text-steel-text">
              y Suministros
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={toggleCart}
          aria-label="Abrir carrito de compras"
          className="relative flex items-center gap-2 rounded-sm border border-white/10 bg-steel px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-rider-orange/50"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span className="hidden sm:inline">Carrito</span>
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rider-orange px-1 text-[11px] font-bold text-asphalt">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

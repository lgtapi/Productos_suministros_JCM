"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const lowStock = product.stock <= 10;

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-sm border border-white/5 bg-steel transition-colors hover:border-rider-orange/40">
      {/* Corner spec tag — homologa el casco como una etiqueta de certificación */}
      <div className="absolute left-0 top-3 z-10 flex items-center gap-1.5 rounded-r-sm bg-asphalt/90 py-1 pl-2 pr-3 text-[11px] font-semibold uppercase tracking-wide text-rider-yellow">
        <span className="gauge-dot h-1.5 w-1.5 rounded-full bg-rider-yellow" />
        {product.cert}
      </div>

      {product.badge && (
        <div className="absolute right-0 top-3 z-10 rounded-l-sm bg-rider-orange py-1 px-3 text-[11px] font-semibold uppercase tracking-wide text-asphalt">
          {product.badge}
        </div>
      )}

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-asphalt-light">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-speed-lines opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-xl font-semibold leading-tight text-ink">
          {product.name}
        </h3>
        <p className="text-sm text-steel-text">{product.spec}</p>
        <p className="line-clamp-2 text-sm text-steel-text/80">
          {product.description}
        </p>

        <div className="mt-2 flex items-center gap-1 text-rider-yellow">
          {"★".repeat(Math.round(product.rating))}
          <span className="text-steel-text/50">
            {"★".repeat(5 - Math.round(product.rating))}
          </span>
          <span className="ml-1 text-xs text-steel-text">
            {product.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <p className="font-display text-2xl font-bold text-ink">
              {formatCOP(product.price)}
            </p>
            <p
              className={`text-xs font-medium ${
                lowStock ? "text-rider-orange" : "text-steel-text"
              }`}
            >
              {lowStock ? `Últimas ${product.stock} unidades` : "En stock"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className={`rounded-sm px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
              justAdded
                ? "bg-rider-yellow text-asphalt"
                : "bg-rider-orange text-asphalt hover:bg-rider-yellow"
            }`}
          >
            {justAdded ? "Agregado ✓" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  );
}

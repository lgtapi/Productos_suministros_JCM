"use client";

import { useMemo, useState } from "react";
import { categories, products } from "@/data/products";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState("todos");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("relevancia");

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchesCategory =
        activeCategory === "todos" || p.category === activeCategory;
      const matchesQuery = p.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });

    if (sort === "precio-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "precio-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [activeCategory, query, sort]);

  return (
    <main>
      <Header />
      <CartDrawer />

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden border-b border-white/5 bg-asphalt-light bg-speed-lines">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-16 sm:flex-row sm:items-center sm:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-jmc.jpeg"
            alt="JMC Repuestos y Suministros"
            className="hero-logo h-28 w-28 shrink-0 rounded-sm object-cover sm:h-36 sm:w-36"
          />

          <div className="hero-text">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-rider-orange">
              <span className="h-px w-8 bg-rider-orange" />
              JMC Repuestos y Suministros
            </div>
            <h1 className="max-w-2xl font-display text-5xl font-bold leading-[0.95] tracking-tight text-ink sm:text-7xl">
              Equípate para
              <br />
              <span className="text-rider-orange">rodar seguro.</span>
            </h1>
            <p className="mt-6 max-w-md text-steel-text">
              Cascos, guantes, rodilleras y candados de seguridad para cada
              tipo de motociclista.
            </p>
          </div>
        </div>
        {/* franja tipo bandera a cuadros como remate del hero */}
        <div
          className="h-3 w-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #F5F6F7 0 16px, #14171A 16px 32px)",
          }}
        />
      </section>

      {/* ---------- FILTROS ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-6 border-b border-white/5 pb-8 md:flex-row md:items-end md:justify-between">
          <CategoryFilter
            categories={categories}
            active={activeCategory}
            onChange={setActiveCategory}
          />

          <div className="flex gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar producto…"
              className="w-48 rounded-sm border border-white/10 bg-steel px-3 py-2 text-sm text-ink placeholder:text-steel-text/50 focus:border-rider-orange focus:outline-none"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-sm border border-white/10 bg-steel px-3 py-2 text-sm text-ink focus:border-rider-orange focus:outline-none"
            >
              <option value="relevancia">Relevancia</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
              <option value="rating">Mejor calificados</option>
            </select>
          </div>
        </div>

        {/* ---------- GRID ---------- */}
        <p className="mt-6 text-sm text-steel-text">
          {filtered.length}{" "}
          {filtered.length === 1 ? "producto encontrado" : "productos encontrados"}
        </p>

        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center gap-2 text-center text-steel-text">
            <p className="font-display text-2xl text-ink">
              Sin resultados en pista
            </p>
            <p className="text-sm">
              Ajusta la búsqueda o elige otra categoría.
            </p>
          </div>
        )}
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="border-t border-white/5 bg-asphalt-light">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-ink">
              JMC <span className="text-rider-orange">Repuestos</span> y
              Suministros
            </p>
            <p className="mt-2 max-w-xs text-xs text-steel-text">
              Cascos, guantes, rodilleras y candados para motociclistas.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-sm sm:flex-row sm:gap-10">
            <div className="flex items-start gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 shrink-0 text-rider-orange"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <p className="font-medium text-ink">Ubicación</p>
                <p className="text-steel-text">Av 1 de Mayo N° 28-55</p>
              </div>
            </div>

            <a
              href="https://wa.me/573214806745"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 transition-colors hover:text-rider-orange"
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
                className="mt-0.5 shrink-0 text-rider-orange"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              <div>
                <p className="font-medium text-ink">Contáctanos</p>
                <p className="text-steel-text">321 480 6745</p>
              </div>
            </a>
          </div>
        </div>

        <div className="border-t border-white/5">
          <p className="mx-auto max-w-6xl px-6 py-4 text-xs text-steel-text/70">
            JMC Repuestos y Suministros · 
          </p>
        </div>
      </footer>
    </main>
  );
}

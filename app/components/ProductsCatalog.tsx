"use client";

import { useMemo, useState } from "react";
import { PRODUCT_CATEGORIES } from "@/lib/products";
import type { Product, ProductCategory } from "@/lib/types/product";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

type ProductsCatalogProps = {
  products: Product[];
};

export function ProductsCatalog({ products }: ProductsCatalogProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProductCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  return (
    <div>
      <Reveal variant="card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-accent sm:text-sm sm:font-semibold sm:tracking-[0.2em]">
              קטלוג מוצרים
            </p>
            <h1 className="mt-1.5 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              מוצרים
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500 sm:text-base">
              עיינו בקטלוג, בחרו כמויות והעבירו הזמנה לנציג — ללא תשלום מקוון.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:max-w-md">
            <label className="sr-only" htmlFor="product-search">
              חיפוש מוצר
            </label>
            <input
              id="product-search"
              type="search"
              placeholder="חיפוש לפי שם או מק״ט…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 w-full rounded-xl border border-white/10 bg-brand-surface px-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-brand-accent/40"
            />
          </div>
        </div>
      </Reveal>

      <div className="mt-8 flex flex-wrap gap-2 sm:mt-10">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            category === "all"
              ? "border-brand-accent/50 bg-brand-accent/10 text-brand-accent-soft"
              : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/18 hover:text-zinc-200"
          }`}
        >
          הכל
        </button>
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              category === cat
                ? "border-brand-accent/50 bg-brand-accent/10 text-brand-accent-soft"
                : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/18 hover:text-zinc-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-white/12 bg-brand-surface/50 px-6 py-14 text-center">
          <p className="text-sm text-zinc-500 sm:text-base">
            לא נמצאו מוצרים התואמים לחיפוש או לקטגוריה שנבחרה.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

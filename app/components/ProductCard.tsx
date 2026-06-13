"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types/product";
import { isOrderableProduct } from "@/lib/product-utils";
import { useOrder } from "../context/OrderContext";
import { ProductImagePlaceholder } from "./ProductImagePlaceholder";
import { ProductPrice } from "./ProductPrice";
import { QuantitySelector } from "./QuantitySelector";
import { QuoteRequestButton } from "./QuoteRequestButton";
import { Reveal } from "./Reveal";

type ProductCardProps = {
  product: Product;
  index?: number;
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToOrder } = useOrder();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const orderable = isOrderableProduct(product);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2000);
    return () => window.clearTimeout(timer);
  }, [added]);

  function handleAdd() {
    if (!orderable) return;
    addToOrder(product.id, quantity);
    setAdded(true);
  }

  return (
    <Reveal variant="card" delayMs={index * 95}>
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent shadow-[0_24px_70px_-48px_rgba(0,0,0,0.92)] transition-[border-color,box-shadow] duration-200 hover:border-white/[0.11] sm:rounded-2xl">
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-[4/3] overflow-hidden"
        >
          <ProductImagePlaceholder
            category={product.category}
            name={product.name}
            className="size-full transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            {product.category}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1.5 text-base font-bold leading-snug tracking-tight text-white transition-colors hover:text-brand-accent-soft sm:text-lg">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs font-medium tabular-nums text-zinc-500">
            מק״ט: {product.sku}
          </p>
          <p className="mt-2 line-clamp-2 flex-1 text-[0.8125rem] leading-relaxed text-zinc-500 sm:text-sm">
            {product.shortDescription}
          </p>
          <div className="mt-4 border-t border-white/[0.06] pt-4">
            <ProductPrice product={product} />
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {orderable ? (
              <>
                <QuantitySelector
                  value={quantity}
                  onChange={setQuantity}
                  size="sm"
                />
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg px-4 text-sm font-bold transition-[background-color,transform] duration-200 active:scale-[0.99] ${
                    added
                      ? "bg-white/10 text-brand-accent-soft"
                      : "bg-brand-accent text-brand-ink hover:bg-brand-accent-soft"
                  }`}
                >
                  {added ? "נוסף להזמנה" : "הוסף להזמנה"}
                </button>
              </>
            ) : (
              <QuoteRequestButton
                product={product}
                className="min-h-10 w-full px-4 text-sm sm:w-auto"
              />
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

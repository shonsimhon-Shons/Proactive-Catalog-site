"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types/product";
import { isOrderableProduct } from "@/lib/product-utils";
import { useOrder } from "../context/OrderContext";
import { ProductImagePlaceholder } from "./ProductImagePlaceholder";
import { ProductPrice } from "./ProductPrice";
import { QuantitySelector } from "./QuantitySelector";
import { QuoteRequestButton } from "./QuoteRequestButton";

type ProductDetailClientProps = {
  product: Product;
};

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addToOrder } = useOrder();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const orderable = isOrderableProduct(product);

  function handleAdd() {
    if (!orderable) return;
    addToOrder(product.id, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="overflow-hidden rounded-2xl border border-white/[0.06]">
        <ProductImagePlaceholder
          category={product.category}
          name={product.name}
          className="aspect-square w-full"
          large
        />
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent">
          {product.category}
        </p>
        <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
          {product.name}
        </h1>
        <p className="mt-3 text-sm font-medium tabular-nums text-zinc-500">
          מק״ט: {product.sku}
        </p>
        <p className="mt-5 text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-base">
          {product.shortDescription}
        </p>
        <div className="mt-8 border-t border-white/[0.06] pt-6">
          <ProductPrice product={product} />
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          {orderable ? (
            <>
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex min-h-12 flex-1 items-center justify-center rounded-xl px-8 text-base font-bold transition-[background-color,transform] duration-200 active:scale-[0.99] sm:max-w-xs ${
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
              className="min-h-12 w-full rounded-xl px-8 text-base sm:max-w-sm"
            />
          )}
        </div>
        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-brand-accent-soft"
        >
          <span aria-hidden>←</span>
          חזרה למוצרים
        </Link>
      </div>
    </div>
  );
}

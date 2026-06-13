"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types/product";
import { isOrderableProduct } from "@/lib/product-utils";
import { useOrder } from "../context/OrderContext";
import { ProductImage } from "./ProductImage";
import { ProductPrice } from "./ProductPrice";
import { QuantitySelector } from "./QuantitySelector";
import { QuoteRequestButton } from "./QuoteRequestButton";
import { Reveal } from "./Reveal";

export const productCardShellClass =
  "group flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent shadow-[0_24px_70px_-48px_rgba(0,0,0,0.92)] transition-[border-color,box-shadow] duration-200 hover:border-white/[0.11] sm:rounded-2xl";

const teaserCtaClass =
  "inline-flex min-h-10 w-full items-center justify-center rounded-lg border border-white/[0.12] bg-gradient-to-b from-white/[0.05] to-white/[0.02] px-4 text-sm font-semibold text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[color,background-color,border-color,transform] duration-200 hover:border-brand-accent/35 hover:bg-white/[0.06] hover:text-brand-accent-soft active:scale-[0.99]";

type ProductCardProps = {
  product: Product;
  index?: number;
  variant?: "catalog" | "teaser";
};

export function ProductCard({
  product,
  index = 0,
  variant = "catalog",
}: ProductCardProps) {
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

  const card = (
    <article className={productCardShellClass}>
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <ProductImage
          category={product.category}
          name={product.name}
          image={product.image}
          className="size-full"
          interactive
        />
      </Link>
      <div
        className={
          variant === "teaser"
            ? "flex flex-1 flex-col p-4 sm:p-5"
            : "flex flex-1 flex-col p-5 sm:p-6"
        }
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          {product.category}
        </p>
        <Link href={`/products/${product.slug}`}>
          <h3
            className={
              variant === "teaser"
                ? "mt-1 line-clamp-2 text-base font-bold leading-snug tracking-tight text-white transition-colors hover:text-brand-accent-soft"
                : "mt-1.5 text-base font-bold leading-snug tracking-tight text-white transition-colors hover:text-brand-accent-soft sm:text-lg"
            }
          >
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs font-medium tabular-nums text-zinc-500">
          מק״ט: {product.sku}
        </p>
        {variant === "catalog" ? (
          <p className="mt-2 line-clamp-2 flex-1 text-[0.8125rem] leading-relaxed text-zinc-500 sm:text-sm">
            {product.shortDescription}
          </p>
        ) : null}
        <div
          className={
            variant === "teaser" ? "mt-3 border-t border-white/[0.06] pt-3" : "mt-4 border-t border-white/[0.06] pt-4"
          }
        >
          <ProductPrice product={product} compact={variant === "teaser"} />
        </div>
        {variant === "teaser" ? (
          <Link
            href={`/products/${product.slug}`}
            className={`mt-4 ${teaserCtaClass}`}
          >
            לצפייה במוצר
          </Link>
        ) : (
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
        )}
      </div>
    </article>
  );

  if (variant === "teaser") {
    return card;
  }

  return (
    <Reveal variant="card" delayMs={index * 95}>
      {card}
    </Reveal>
  );
}

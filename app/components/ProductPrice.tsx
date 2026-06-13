import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types/product";

export function ProductPrice({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  if (product.hasPrice && product.price != null) {
    return (
      <div>
        <p
          className={
            compact
              ? "text-base font-bold tabular-nums tracking-tight text-brand-accent"
              : "text-lg font-bold tabular-nums tracking-tight text-brand-accent sm:text-xl"
          }
        >
          {formatPrice(product.price)}
        </p>
        <p className="mt-0.5 text-[11px] text-zinc-500">כולל מע״מ</p>
      </div>
    );
  }
  return (
    <p
      className={
        compact
          ? "text-sm font-semibold text-zinc-400"
          : "text-sm font-semibold text-zinc-400 sm:text-base"
      }
    >
      מוצר ללא מחיר
    </p>
  );
}

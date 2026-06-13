import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types/product";

export function ProductPrice({ product }: { product: Product }) {
  if (product.hasPrice && product.price != null) {
    return (
      <div>
        <p className="text-lg font-bold tabular-nums tracking-tight text-white sm:text-xl">
          {formatPrice(product.price)}
        </p>
        <p className="mt-0.5 text-[11px] text-zinc-500">כולל מע״מ</p>
      </div>
    );
  }
  return (
    <p className="text-sm font-semibold text-zinc-400 sm:text-base">
      מוצר ללא מחיר
    </p>
  );
}

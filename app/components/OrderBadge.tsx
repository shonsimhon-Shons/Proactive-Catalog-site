"use client";

import { useOrder } from "../context/OrderContext";

/** Badge showing order line count — used in header. */
export function OrderBadge() {
  const { totalItems } = useOrder();
  if (totalItems === 0) return null;
  return (
    <span className="absolute -start-1 -top-1 flex size-4.5 min-w-4.5 items-center justify-center rounded-full bg-brand-accent px-1 text-[10px] font-bold leading-none text-brand-ink">
      {totalItems > 99 ? "99+" : totalItems}
    </span>
  );
}

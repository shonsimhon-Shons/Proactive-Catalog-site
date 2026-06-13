"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProductById } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { useOrder } from "../context/OrderContext";
import { ProductPrice } from "./ProductPrice";
import { QuantitySelector } from "./QuantitySelector";
import { Reveal } from "./Reveal";

export function OrderPageClient() {
  const {
    lines,
    customer,
    totalItems,
    pricedSubtotal,
    updateQuantity,
    removeFromOrder,
    setCustomerField,
    clearOrder,
  } = useOrder();

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  useEffect(() => {
    if (!confirmClearOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setConfirmClearOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [confirmClearOpen]);

  function handleWhatsApp() {
    if (lines.length === 0) return;
    const message = buildOrderWhatsAppMessage(lines, customer);
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handleConfirmClear() {
    clearOrder();
    setConfirmClearOpen(false);
  }

  const hasPricedItems = lines.some((l) => {
    const p = getProductById(l.productId);
    return p?.hasPrice && p.price != null;
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {confirmClearOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-brand-ink/80 backdrop-blur-[2px]"
            aria-label="סגור"
            onClick={() => setConfirmClearOpen(false)}
          />
          <div
            role="alertdialog"
            aria-labelledby="clear-order-title"
            aria-describedby="clear-order-desc"
            className="relative w-full max-w-md rounded-2xl border border-white/[0.08] bg-brand-surface p-6 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)] sm:p-7"
          >
            <h2
              id="clear-order-title"
              className="text-lg font-bold tracking-tight text-white"
            >
              מחיקת ההזמנה
            </h2>
            <p
              id="clear-order-desc"
              className="mt-3 text-sm leading-relaxed text-zinc-400"
            >
              האם אתה בטוח שברצונך למחוק את כל ההזמנה?
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/20 hover:text-white active:bg-white/[0.06]"
              >
                ביטול
              </button>
              <button
                type="button"
                onClick={handleConfirmClear}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-brand-red/45 bg-brand-red-deep/50 px-5 text-sm font-bold text-red-100/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color] duration-200 hover:border-brand-red-bright/55 hover:bg-brand-red/35 active:bg-brand-red-deep/65"
              >
                כן, מחק את ההזמנה
              </button>
            </div>
          </div>
        </div>
      )}

      <Reveal variant="card">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-accent sm:text-sm">
          בקשת הזמנה
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-4xl">
          ההזמנה שלי
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-base">
          סקירת הפריטים שנבחרו — שליחה לוואטסאפ לטיפול מול נציג. אין תשלום מקוון
          בשלב זה.
        </p>
      </Reveal>

      {lines.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-white/12 bg-brand-surface/40 px-6 py-16 text-center">
          <p className="text-base text-zinc-400">ההזמנה ריקה.</p>
          <Link
            href="/products"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-accent px-6 text-sm font-bold text-brand-ink transition-colors hover:bg-brand-accent-soft"
          >
            לצפייה במוצרים
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-10 space-y-4">
            {lines.map((line, i) => {
              const product = getProductById(line.productId);
              if (!product) return null;
              return (
                <Reveal key={line.productId} variant="card" delayMs={i * 80}>
                  <li className="rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent p-5 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/products/${product.slug}`}
                          className="text-base font-bold text-white transition-colors hover:text-brand-accent-soft sm:text-lg"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-xs tabular-nums text-zinc-500">
                          מק״ט: {product.sku}
                        </p>
                        <div className="mt-3">
                          <ProductPrice product={product} />
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                        <QuantitySelector
                          value={line.quantity}
                          onChange={(q) => updateQuantity(line.productId, q)}
                          size="sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeFromOrder(line.productId)}
                          className="text-xs font-medium text-zinc-500 underline decoration-white/10 underline-offset-2 transition-colors hover:text-red-300/90"
                        >
                          הסר מההזמנה
                        </button>
                      </div>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>

          <Reveal variant="card" delayMs={120}>
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-brand-surface/60 p-5 sm:p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-zinc-400">
                סיכום
              </h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">סה״כ פריטים</dt>
                  <dd className="font-semibold tabular-nums text-white">
                    {totalItems}
                  </dd>
                </div>
                {hasPricedItems && (
                  <div className="flex justify-between gap-4 border-t border-white/[0.06] pt-2">
                    <dt className="text-zinc-500">סכום לפריטים במחיר (כולל מע״מ)</dt>
                    <dd className="font-bold tabular-nums text-brand-accent-soft">
                      {formatPrice(pricedSubtotal)}
                    </dd>
                  </div>
                )}
                <p className="pt-1 text-xs text-zinc-600">
                  פריטים ללא מחיר יימסרו כהצעת מחיר בוואטסאפ.
                </p>
              </dl>
              <div className="mt-6 flex justify-stretch border-t border-white/[0.06] pt-5 sm:justify-end">
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(true)}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-brand-red/35 bg-brand-red-deep/25 px-5 text-sm font-semibold text-red-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-[background-color,border-color] duration-200 hover:border-brand-red/50 hover:bg-brand-red/20 hover:text-red-100 active:bg-brand-red-deep/40 sm:w-auto"
                >
                  <svg
                    className="size-4 shrink-0 opacity-80"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                    aria-hidden
                  >
                    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 14h10l1-14" />
                  </svg>
                  מחיקת ההזמנה
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal variant="card" delayMs={160}>
            <form
              className="mt-8 space-y-4 rounded-xl border border-white/[0.06] bg-brand-surface/40 p-5 sm:p-6"
              onSubmit={(e) => {
                e.preventDefault();
                handleWhatsApp();
              }}
            >
              <h2 className="text-lg font-bold text-white">פרטי לקוח</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium text-zinc-500">
                    שם מלא *
                  </span>
                  <input
                    required
                    type="text"
                    value={customer.fullName}
                    onChange={(e) =>
                      setCustomerField("fullName", e.target.value)
                    }
                    className="h-11 w-full rounded-lg border border-white/10 bg-brand-ink px-3 text-sm text-white outline-none focus:border-brand-accent/40"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-zinc-500">
                    טלפון *
                  </span>
                  <input
                    required
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomerField("phone", e.target.value)}
                    className="h-11 w-full rounded-lg border border-white/10 bg-brand-ink px-3 text-sm text-white outline-none focus:border-brand-accent/40"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-zinc-500">
                    שם עסק / חברה
                  </span>
                  <input
                    type="text"
                    value={customer.company}
                    onChange={(e) =>
                      setCustomerField("company", e.target.value)
                    }
                    className="h-11 w-full rounded-lg border border-white/10 bg-brand-ink px-3 text-sm text-white outline-none focus:border-brand-accent/40"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium text-zinc-500">
                    עיר
                  </span>
                  <input
                    type="text"
                    value={customer.city}
                    onChange={(e) => setCustomerField("city", e.target.value)}
                    className="h-11 w-full rounded-lg border border-white/10 bg-brand-ink px-3 text-sm text-white outline-none focus:border-brand-accent/40"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium text-zinc-500">
                    הערות להזמנה
                  </span>
                  <textarea
                    rows={3}
                    value={customer.notes}
                    onChange={(e) => setCustomerField("notes", e.target.value)}
                    className="w-full resize-y rounded-lg border border-white/10 bg-brand-ink px-3 py-2.5 text-sm text-white outline-none focus:border-brand-accent/40"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-base font-bold text-white shadow-[0_12px_40px_-12px_rgba(37,211,102,0.45)] transition-[transform,background-color] duration-200 hover:bg-[#20bd5a] active:scale-[0.99] sm:w-auto sm:min-w-[240px]"
              >
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                העבר לוואטסאפ
              </button>
            </form>
          </Reveal>
        </>
      )}
    </div>
  );
}

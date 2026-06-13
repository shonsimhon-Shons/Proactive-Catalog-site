"use client";

import { useMemo, useState } from "react";
import { products } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types/product";
import { Reveal } from "./Reveal";

/**
 * Admin prototype — visual preview only.
 * TODO: Protect route with Supabase Auth (middleware + session).
 * TODO: Load/save products from Supabase `products` table.
 * TODO: Persist order submissions to Supabase `orders` + `order_lines`.
 */
export function AdminPrototype() {
  const [search, setSearch] = useState("");
  const [localProducts, setLocalProducts] = useState<Product[]>(products);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return localProducts;
    return localProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q),
    );
  }, [localProducts, search]);

  function toggleHasPrice(id: string) {
    setLocalProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              hasPrice: !p.hasPrice,
              price: !p.hasPrice ? p.price ?? 0 : null,
            }
          : p,
      ),
    );
  }

  function toggleStatus(id: string) {
    setLocalProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "active" ? "hidden" : "active" }
          : p,
      ),
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Reveal variant="card">
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-sm text-amber-200/90">
          <strong className="font-semibold">אזור פנימי — אב טיפוס בלבד.</strong>{" "}
          אין אימות משתמשים. נתונים לא נשמרים לשרת. בעתיד: Supabase Auth +
          ניהול מוצרים והזמנות.
        </div>
        <h1 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
          ניהול מוצרים — תצוגה מקדימה
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          /admin — ממשק לדוגמה לניהול קטלוג והזמנות.
        </p>
      </Reveal>

      <Reveal variant="card" delayMs={80}>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            placeholder="חיפוש לפי שם או מק״ט…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-full max-w-md rounded-lg border border-white/10 bg-brand-surface px-4 text-sm text-white outline-none focus:border-brand-accent/40"
          />
          <p className="text-xs text-zinc-600">
            {filtered.length} מוצרים · שינויים מקומיים בדפדפן בלבד
          </p>
        </div>
      </Reveal>

      <Reveal variant="card" delayMs={120}>
        <div className="mt-6 overflow-x-auto rounded-xl border border-white/[0.06]">
          <table className="w-full min-w-[720px] text-start text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] bg-brand-surface/80 text-xs uppercase tracking-wider text-zinc-500">
                <th className="px-4 py-3 font-semibold">שם</th>
                <th className="px-4 py-3 font-semibold">מק״ט</th>
                <th className="px-4 py-3 font-semibold">קטגוריה</th>
                <th className="px-4 py-3 font-semibold">מחיר</th>
                <th className="px-4 py-3 font-semibold">סטטוס</th>
                <th className="px-4 py-3 font-semibold">פעולות</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-white/[0.04] transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-4 py-3 font-medium text-white">{p.name}</td>
                  <td className="px-4 py-3 tabular-nums text-zinc-400">{p.sku}</td>
                  <td className="px-4 py-3 text-zinc-500">{p.category}</td>
                  <td className="px-4 py-3">
                    {p.hasPrice && p.price != null
                      ? formatPrice(p.price)
                      : "הצעת מחיר"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                        p.status === "active"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-zinc-500/10 text-zinc-500"
                      }`}
                    >
                      {p.status === "active" ? "פעיל" : "מוסתר"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="rounded-md border border-white/10 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-brand-accent/30 hover:text-brand-accent-soft"
                        onClick={() => toggleHasPrice(p.id)}
                      >
                        {p.hasPrice ? "הצעת מחיר" : "הגדר מחיר"}
                      </button>
                      <button
                        type="button"
                        className="rounded-md border border-white/10 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20"
                        onClick={() => toggleStatus(p.id)}
                      >
                        {p.status === "active" ? "הסתר" : "הצג"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal variant="card" delayMs={160}>
        <section className="mt-12 rounded-xl border border-dashed border-white/12 bg-brand-surface/30 p-6">
          <h2 className="text-lg font-bold text-white">תצוגת הזמנות (אב טיפוס)</h2>
          <p className="mt-2 text-sm text-zinc-500">
            כאן יוצגו הזמנות שנשלחו מלקוחות לאחר חיבור Supabase — כולל סטטוס
            טיפול, נציג מטפל ותאריך.
          </p>
          <div className="mt-4 rounded-lg border border-white/[0.06] bg-brand-ink/50 px-4 py-8 text-center text-sm text-zinc-600">
            אין הזמנות שמורות — שליחות וואטסאפ בלבד בשלב זה.
          </div>
        </section>
      </Reveal>
    </div>
  );
}

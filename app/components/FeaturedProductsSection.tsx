import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

export function FeaturedProductsSection() {
  const featured = getFeaturedProducts();

  return (
    <section
      id="featured-products"
      className="relative scroll-mt-24 border-t border-brand-line bg-brand-ink py-14 sm:scroll-mt-28 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand-accent/35 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="card">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-accent sm:text-sm sm:font-semibold sm:tracking-[0.2em]">
                קטלוג מוצרים
              </p>
              <h2 className="mt-1.5 text-pretty text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl sm:leading-tight">
                מוצרים מובילים מתוך הקטלוג
              </h2>
            </div>
            <p className="max-w-lg text-[0.8125rem] leading-relaxed text-zinc-500 sm:text-base sm:text-brand-muted">
              גלו מגוון מוצרים לתחום החשמל, התאורה, התעשייה והאספקה — עם אפשרות
              לבחור מוצרים ולהעביר הזמנה מסודרת להמשך טיפול.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 -mx-4 flex gap-4 overflow-x-auto px-4 pb-1 snap-x snap-mandatory [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-5 [&::-webkit-scrollbar]:hidden">
          {featured.map((product, i) => (
            <Reveal
              key={product.id}
              variant="card"
              delayMs={i * 80}
              className="w-[17.5rem] shrink-0 snap-start sm:w-auto sm:shrink"
            >
              <ProductCard product={product} variant="teaser" />
            </Reveal>
          ))}
        </div>

        <Reveal variant="card" delayMs={120}>
          <div className="mt-10 flex justify-center sm:mt-14">
            <Link
              href="/products"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-accent px-8 py-3.5 text-base font-bold text-brand-ink shadow-[0_0_0_1px_rgba(111,44,27,0.12),0_12px_40px_-12px_var(--accent-glow)] transition-[transform,background-color,box-shadow] duration-200 hover:bg-brand-accent-soft hover:shadow-[0_0_0_1px_rgba(111,44,27,0.15),0_16px_44px_-14px_var(--accent-glow)] active:scale-[0.99] sm:w-auto sm:min-w-[280px]"
            >
              לעיון בכל המוצרים
              <svg
                className="size-4 shrink-0 rtl:rotate-180"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
                aria-hidden
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

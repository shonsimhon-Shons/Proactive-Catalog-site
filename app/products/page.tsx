import type { Metadata } from "next";
import { PageShell } from "@/app/components/SiteFooter";
import { ProductsCatalog } from "@/app/components/ProductsCatalog";
import { getActiveProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "מוצרים | ProActive Alpha",
  description: "קטלוג מוצרים — בחירה והעברת הזמנה לנציג.",
};

export default function ProductsPage() {
  const activeProducts = getActiveProducts();

  return (
    <PageShell>
      <section className="border-b border-brand-line bg-brand-surface py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ProductsCatalog products={activeProducts} />
        </div>
      </section>
    </PageShell>
  );
}

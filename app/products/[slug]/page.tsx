import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/app/components/SiteFooter";
import { ProductDetailClient } from "@/app/components/ProductDetailClient";
import { getActiveProducts, getProductBySlug } from "@/lib/products";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getActiveProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "מוצר לא נמצא" };
  return {
    title: `${product.name} | ProActive Alpha`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <PageShell>
      <section className="border-b border-brand-line bg-brand-surface py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ProductDetailClient product={product} />
        </div>
      </section>
    </PageShell>
  );
}

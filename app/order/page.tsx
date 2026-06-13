import type { Metadata } from "next";
import { PageShell } from "@/app/components/SiteFooter";
import { OrderPageClient } from "@/app/components/OrderPageClient";

export const metadata: Metadata = {
  title: "ההזמנה שלי | ProActive Alpha",
  description: "סקירת הזמנה והעברה לוואטסאפ לטיפול מול נציג.",
};

export default function OrderPage() {
  return (
    <PageShell>
      <section className="border-b border-brand-line bg-brand-surface py-6 sm:py-8">
        <OrderPageClient />
      </section>
    </PageShell>
  );
}

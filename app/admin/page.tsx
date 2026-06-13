import type { Metadata } from "next";
import { PageShell } from "@/app/components/SiteFooter";
import { AdminPrototype } from "@/app/components/AdminPrototype";

export const metadata: Metadata = {
  title: "ניהול | ProActive Alpha",
  description: "אזור ניהול פנימי — אב טיפוס.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <PageShell>
      <section className="border-b border-brand-line bg-brand-surface py-6 sm:py-8">
        <AdminPrototype />
      </section>
    </PageShell>
  );
}

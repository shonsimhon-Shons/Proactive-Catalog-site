import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/app/components/SiteFooter";
import { Reveal } from "@/app/components/Reveal";
import { buildAboutContactWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "אודות | ProActive Alpha",
  description:
    "ProActive Alpha — שותפים לתחום החשמל, התעשייה והאספקה. פתרונות, ציוד וליווי מקצועי.",
};

const SECTIONS = [
  {
    id: "who",
    title: "מי אנחנו",
    body:
      "ProActive Alpha היא חברה ישראלית המתמחה באספקה, ייעוץ וליווי בתחומי החשמל, התעשייה והתשתיות. אנחנו עובדים מול לקוחות שמחפשים שותף אמין — לא רק ספק — מי שמבין את הצורך בשטח ויודע להתאים פתרון מדויק לכל פרויקט.",
  },
  {
    id: "what",
    title: "מה החברה עושה",
    body:
      "אנו מרכזים עבור הלקוחות מגוון רחב של מוצרים, רכיבים ופתרונות הנדסיים — מקטלוג דיגיטלי ועד ליווי אישי מול נציג. ההזמנה מתבצעת בצורה פשוטה ושקופה: בחירת פריטים, העברת בקשה, וטיפול מול נציג להמשך התהליך — ללא תשלום מקוון בשלב זה.",
  },
  {
    id: "solutions",
    title: "פתרונות וציוד לתחום החשמל, התעשייה והאספקה",
    body:
      "הקטלוג שלנו מכסה כלי עבודה ידניים, פירזול ועיגון, ציוד הרמה וקשירה, רשתות וציוד נלווה לבנייה, וכלי עבודה וציוד טכני. אנו מתאימים את האספקה לדרישות הפרויקט — ממוסכים ומפעלים ועד קבלנים, חברות ולקוחות פרטיים.",
  },
  {
    id: "service",
    title: "שירות מקצועי וליווי לקוחות",
    body:
      "צוות מקצועי זמין לייעוץ, התאמת מפרטים ומענה הנדסי. אנחנו מלווים את הלקוח משלב הבחירה ועד האספקה — עם תיעוד ברור, מעקב הזמנות וזמינות לשאלות לאורך הדרך.",
  },
  {
    id: "quality",
    title: "זמינות, אמינות ואיכות",
    body:
      "אנו שמים דגש על מוצרים איכותיים, תקנים מוכרים ואספקה בזמן. שקיפות במחירים — כולל מע״מ כשמוצג מחיר, או הצעת מחיר אישית לפריטים מיוחדים. המטרה: לצמצם עצירות בפרויקט ולתת לכם ביטחון בהחלטות הרכש.",
  },
  {
    id: "audience",
    title: "התאמה ללקוחות פרטיים, עסקיים ובעלי מקצוע",
    body:
      "בין אם אתם קבלן חשמל, מנהל רכש במפעל, בעל עסק או לקוח פרטי המשדרג את הבית — אנו מתאימים את השירות, הקטלוג והליווי לרמת הצורך שלכם. גמישות, מקצועיות ויחס אישי בכל ערוץ.",
  },
] as const;

export default function AboutPage() {
  return (
    <PageShell>
      <section className="relative border-b border-brand-line bg-brand-surface py-12 sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand-accent/35 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="card">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-accent sm:text-sm sm:font-semibold sm:tracking-[0.2em]">
              אודות
            </p>
            <h1 className="mt-1.5 max-w-3xl text-pretty text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl sm:leading-tight lg:text-5xl">
              ProActive Alpha — שותפים לתעשייה, חשמל ואספקה מקצועית
            </h1>
            <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-lg sm:text-zinc-300">
              חברה המתמחה בפתרונות חשמליים ותעשייתיים, בקטלוג מוצרים רחב
              ובליווי אישי — ללקוחות פרטיים, עסקיים ובעלי מקצוע.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:gap-6">
            {SECTIONS.map((section, i) => (
              <Reveal key={section.id} variant="card" delayMs={i * 80}>
                <article
                  id={section.id}
                  className="scroll-mt-28 flex h-full flex-col rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent p-6 shadow-[0_24px_70px_-48px_rgba(0,0,0,0.92)] sm:rounded-2xl sm:p-7"
                >
                  <div
                    className="mb-5 h-0.5 w-9 shrink-0 rounded-full bg-gradient-to-l from-brand-accent to-brand-accent/15"
                    aria-hidden
                  />
                  <h2 className="text-lg font-bold leading-snug tracking-tight text-white sm:text-xl">
                    {section.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[0.8125rem] leading-relaxed text-zinc-500 sm:text-sm sm:text-brand-muted">
                    {section.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal variant="card" delayMs={120}>
            <div className="mt-12 flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-brand-ink/40 p-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="text-base font-bold text-white sm:text-lg">
                  מוכנים לעבוד איתנו?
                </p>
                <p className="mt-1.5 text-sm text-zinc-500">
                  עיינו בקטלוג או צרו קשר — נשמח ללוות אתכם.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
                <Link
                  href="/products"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-accent px-6 text-sm font-bold text-brand-ink transition-colors hover:bg-brand-accent-soft"
                >
                  לקטלוג המוצרים
                </Link>
                <a
                  href={buildAboutContactWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] px-6 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
                >
                  צור קשר
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

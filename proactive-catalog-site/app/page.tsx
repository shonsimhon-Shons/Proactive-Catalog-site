import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./components/Reveal";

/** Next/Image will request responsive widths; keep source modest for cache efficiency. */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1920&q=75";

/** Served from /public — intrinsic 1000×600 (5:3). */
const BRAND_LOGO_SRC = "/לוגו פרואקטיב.png";

const CATALOG_FLIPBOOK_URL =
  "https://heyzine.com/flip-book/de0a7eb03f.html#page/1";

function BrandLogo({
  variant,
  priority,
}: {
  variant: "header" | "footer";
  priority?: boolean;
}) {
  /* Intrinsic asset is 1000×600 — lock frame to 5:3 for crisp layout. */
  const box =
    variant === "header"
      ? "relative h-12 w-[5rem] shrink-0 sm:h-14 sm:w-[5.8333rem] lg:h-16 lg:w-[6.6667rem]"
      : "relative h-9 w-[3.75rem] shrink-0 sm:h-11 sm:w-[4.5833rem] md:h-12 md:w-[5rem]";

  return (
    <div className={box}>
      <Image
        src={BRAND_LOGO_SRC}
        alt="פרואקטיב"
        fill
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={
          variant === "header"
            ? "(max-width: 640px) 200px, (max-width: 1024px) 240px, 320px"
            : "(max-width: 480px) 120px, (max-width: 768px) 144px, 176px"
        }
        className="object-contain object-center"
      />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative flex min-h-full flex-col bg-brand-ink text-zinc-100">
      <header className="absolute inset-x-0 top-0 z-20 border-b border-white/[0.06] bg-brand-ink/75 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm supports-[backdrop-filter]:bg-brand-ink/55">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-6 sm:px-8 sm:py-5">
          <Link
            href="#"
            className="inline-flex shrink-0 items-center rounded-md outline-offset-4 transition-[opacity,transform] duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent/40 active:scale-[0.98] active:opacity-80"
            aria-label="פרואקטיב — ProActive Alpha"
          >
            <BrandLogo variant="header" priority />
          </Link>
          <nav className="flex shrink-0 items-center gap-1 text-sm font-medium text-zinc-300 sm:gap-8 sm:text-sm">
            <a
              href="#about"
              className="hidden rounded-lg px-3 py-3 transition-colors hover:text-brand-accent sm:inline sm:px-0 sm:py-0"
            >
              אודות
            </a>
            <a
              href="#services"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 py-2.5 transition-colors active:bg-white/5 hover:text-brand-accent sm:min-h-0 sm:min-w-0 sm:px-0 sm:py-0"
            >
              שירותים
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 py-2.5 transition-colors active:bg-white/5 hover:text-brand-accent sm:min-h-0 sm:min-w-0 sm:px-0 sm:py-0"
            >
              צור קשר
            </a>
          </nav>
        </div>
      </header>

      <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-[max(1.25rem,env(safe-area-inset-bottom,0px)+0.75rem)] pt-[calc(5.75rem+env(safe-area-inset-top,0px))] sm:pb-24 sm:pt-32">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            priority
            quality={75}
            sizes="(max-width: 640px) 100vw, (max-width: 1200px) 100vw, 1200px"
            className="object-cover object-[center_32%] sm:object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/88 to-brand-red-deep/75"
            aria-hidden
          />
          <div
            className="hero-shimmer pointer-events-none absolute inset-0 bg-gradient-to-l from-brand-red-bright/22 via-transparent to-brand-accent/10 max-md:from-brand-red-bright/18"
            aria-hidden
          />
          <div className="hero-grid pointer-events-none absolute inset-0 opacity-[0.32] mix-blend-soft-light max-md:opacity-[0.26]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal eager>
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3.5 py-2 text-[11px] font-semibold leading-snug text-zinc-300 sm:mb-6 sm:bg-white/5 sm:px-4 sm:py-1.5 sm:text-sm sm:font-medium sm:text-zinc-200 sm:backdrop-blur-sm">
              <span className="size-1.5 shrink-0 rounded-full bg-brand-accent shadow-[0_0_12px_rgba(232,185,35,0.85)]" />
              <span className="text-pretty">
                תשתיות תעשייתיות · דיוק · אמינות
              </span>
            </div>
          </Reveal>

          <Reveal eager>
            <h1 className="max-w-4xl text-pretty text-[clamp(1.75rem,6.5vw,2.35rem)] font-extrabold leading-[1.11] tracking-[-0.02em] text-white sm:text-balance sm:text-5xl sm:leading-[1.08] sm:tracking-tight md:text-6xl lg:text-7xl">
              <span className="block text-[0.72em] font-bold uppercase tracking-[0.18em] text-zinc-400 sm:hidden">
                ProActive Alpha
              </span>
              <span className="mt-1 block sm:mt-0 sm:inline">
                <span className="hidden sm:inline">ProActive Alpha — </span>
                הכוח המדויק מאחורי{" "}
              </span>
              <span className="bg-gradient-to-l from-brand-accent to-brand-accent-soft bg-clip-text text-transparent">
                קווי הייצור של המחר
              </span>
            </h1>
          </Reveal>

          <Reveal eager>
            <p
              id="about"
              className="mt-5 scroll-mt-28 max-w-2xl text-pretty text-[0.9375rem] font-normal leading-[1.65] text-zinc-400 sm:mt-6 sm:scroll-mt-36 sm:text-lg sm:leading-relaxed sm:text-zinc-300"
            >
              אנו מלווים תעשייה כבדה ומתקדמת באספקה הנדסית ובשילוב רכיבים —
              מתוך ניסיון בשטח, תקני איכות ברורים, ותיאום צמוד מול צוותי רכש
              והנדסה לאורך כל מחזור הפרויקט.
            </p>
          </Reveal>

          <Reveal eager>
            <div className="mt-8 flex w-full flex-col gap-3.5 sm:mt-10 sm:w-auto sm:flex-row sm:items-stretch sm:justify-start sm:gap-3.5">
              <a
                href={CATALOG_FLIPBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="הקטלוג שלנו — נפתח בכרטיסייה חדשה"
                className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-accent px-7 py-3.5 text-[0.9375rem] font-bold leading-none tracking-tight text-brand-ink shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_12px_40px_-12px_rgba(232,185,35,0.55)] transition-[transform,background-color,box-shadow] duration-200 ease-out active:scale-[0.99] sm:min-h-11 sm:w-auto sm:rounded-lg sm:px-8 sm:py-3.5 sm:text-base hover:-translate-y-px hover:bg-brand-accent-soft hover:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_16px_44px_-14px_rgba(232,185,35,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              >
                <span className="min-w-0">הקטלוג שלנו</span>
                <svg
                  className="size-[1.125rem] shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px rtl:group-hover:-translate-x-px sm:size-[1.2rem]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  aria-hidden
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <path d="M15 3h6v6" />
                  <path d="M10 14 21 3" />
                </svg>
              </a>
              <a
                href="#contact"
                className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-gradient-to-b from-white/[0.05] to-white/[0.02] px-7 py-3.5 text-[0.9375rem] font-semibold leading-none tracking-tight text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out active:scale-[0.99] sm:min-h-11 sm:w-auto sm:rounded-lg sm:px-8 sm:py-3.5 sm:text-base hover:border-white/20 hover:bg-white/[0.06] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(232,185,35,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400/40"
              >
                יצירת קשר מקצועי
                <svg
                  className="size-[1.125rem] shrink-0 text-zinc-500 transition-colors duration-200 group-hover:text-brand-accent-soft sm:size-[1.2rem]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  aria-hidden
                >
                  <path d="M4 6h16v12H4V6Z" />
                  <path d="m4 7 8 5 8-5" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="services"
        className="relative scroll-mt-24 border-t border-brand-line bg-brand-surface py-14 sm:scroll-mt-28 sm:py-28"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand-accent/35 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="card" delayMs={0}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-accent sm:text-sm sm:font-semibold sm:tracking-[0.2em]">
                  שירותים
                </p>
                <h2 className="mt-1.5 max-w-xl text-pretty text-2xl font-bold leading-[1.15] tracking-tight text-white sm:mt-2 sm:text-4xl sm:leading-tight">
                  יכולות תעשייתיות וליווי מקצועי
                </h2>
              </div>
              <p className="max-w-md text-[0.8125rem] leading-relaxed text-zinc-500 sm:text-base sm:text-brand-muted">
                עבודה שיטתית מול ארגונים — אספקה, הנדסה ולוגיסטיקה. לא חנות
                מקוונת, אלא שקיפות ואחריות לאורך הפרויקט.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {[
              {
                id: "industrial",
                title: "פתרונות תעשייתיים",
                body:
                  "אינטגרציה של מערכות ורכיבים במפעלים ובתשתיות — איפיון מול צורך בשטח, בחירת חומרה מתאימה, וליווי בשלבי התקנה ובדיקות.",
              },
              {
                id: "supply",
                title: "אספקה הנדסית",
                body:
                  "סימוכין למפרט, תאימות לתקן הפרויקט, ומעקב שקוף מהזמנה ועד אספקה. ממשק אחיד לרכש ולהנדסה.",
              },
              {
                id: "logistics",
                title: "לוגיסטיקה וזמינות",
                body:
                  "מלאי ותזמון לפי הסכמים, זמני אספקה צפויים, ותיאום מול לוחות הייצור שלכם — פחות עצירות בקו.",
              },
              {
                id: "quality",
                title: "איכות ודיוק",
                body:
                  "תקני איכות מוגדרים, בקרת כניסה לחומר, וביצועים יציבים בתנאי עומס, לחץ וטמפרטורה כפי שנדרש אצלכם.",
              },
              {
                id: "support",
                title: "ליווי מקצועי",
                body:
                  "מענה הנדסי, תיעוד טכני, והמשכיות מול אותם אנשים — מהצעה ראשונה ועד תמיכה אחרי האספקה.",
              },
            ].map((card, i) => (
              <Reveal key={card.id} variant="card" delayMs={i * 95}>
                <div className="group relative flex h-full flex-col rounded-xl border border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent p-6 shadow-[0_24px_70px_-48px_rgba(0,0,0,0.92)] transition-[border-color,box-shadow] duration-200 sm:rounded-2xl sm:p-7 hover:border-white/[0.11] hover:shadow-[0_28px_80px_-44px_rgba(0,0,0,0.95)]">
                  <div
                    className="mb-5 h-0.5 w-9 shrink-0 rounded-full bg-gradient-to-l from-brand-accent to-brand-accent/15"
                    aria-hidden
                  />
                  <h3 className="text-lg font-bold leading-snug tracking-tight text-white sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.8125rem] leading-relaxed text-zinc-500 sm:text-sm sm:text-brand-muted">
                    {card.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="mt-auto scroll-mt-24 border-t border-brand-line bg-brand-ink sm:scroll-mt-28"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 pb-[max(2.5rem,env(safe-area-inset-bottom,0px)+1.5rem)] sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <Reveal>
              <div className="flex items-start gap-3.5 sm:gap-4">
                <BrandLogo variant="footer" />
                <div className="min-w-0">
                  <p className="text-xl font-bold tracking-tight text-white sm:text-lg">
                    ProActive Alpha
                  </p>
                  <p className="mt-2 max-w-md text-[0.8125rem] leading-relaxed text-zinc-500 sm:text-sm sm:text-brand-muted">
                    שותפים תעשייתיים לצמיחה — משלב האפיון ועד האספקה בשטח.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delayMs={100}>
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent sm:text-xs sm:font-semibold">
                    יצירת קשר
                  </p>
                  <ul className="mt-3 space-y-1 sm:mt-4 sm:space-y-3">
                    <li className="text-[0.8125rem] sm:text-sm">
                      <a
                        href="tel:+97235000000"
                        className="flex min-h-11 items-center gap-2 rounded-lg py-1 text-zinc-100 transition-colors active:bg-white/5 sm:min-h-0 sm:inline sm:py-0 hover:text-brand-accent-soft"
                      >
                        <span className="shrink-0 text-zinc-500">טלפון</span>
                        <span className="font-semibold underline decoration-white/15 underline-offset-4 sm:no-underline">
                          +972-3-500-0000
                        </span>
                      </a>
                    </li>
                    <li className="text-[0.8125rem] sm:text-sm">
                      <a
                        href="mailto:info@proactive-alpha.com"
                        className="flex min-h-11 flex-wrap items-center gap-x-2 gap-y-0.5 rounded-lg py-1 transition-colors active:bg-white/5 sm:min-h-0 sm:inline sm:py-0"
                      >
                        <span className="w-full shrink-0 text-zinc-500 sm:w-auto">
                          דוא״ל
                        </span>
                        <span className="font-semibold text-white underline decoration-white/20 underline-offset-4 break-all sm:no-underline hover:text-brand-accent-soft">
                          info@proactive-alpha.com
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent sm:text-xs sm:font-semibold">
                    כתובת
                  </p>
                  <address className="mt-3 text-[0.8125rem] not-italic leading-relaxed text-zinc-400 sm:mt-4 sm:text-sm sm:text-zinc-300">
                    רחוב התעשייה 12
                    <br />
                    אזור תעשייה, ישראל
                  </address>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-[11px] leading-relaxed text-zinc-500 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-8 sm:text-xs">
            <p>
              © {new Date().getFullYear()} ProActive Alpha. כל הזכויות שמורות.
            </p>
            <p className="text-zinc-600 max-sm:text-center">
              תכנון תעשייתי · דיוק הנדסי · שירות פרימיום
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

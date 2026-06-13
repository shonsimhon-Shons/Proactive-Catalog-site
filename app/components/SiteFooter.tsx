import { BrandLogo } from "./BrandLogo";
import { Reveal } from "./Reveal";
import { SiteHeader } from "./SiteHeader";

export function SiteFooter() {
  return (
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
          <p>© {new Date().getFullYear()} ProActive Alpha. כל הזכויות שמורות.</p>
          <p className="text-zinc-600 max-sm:text-center">
            תכנון תעשייתי · דיוק הנדסי · שירות פרימיום
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Standard page shell for catalog / order / admin routes */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-brand-ink text-zinc-100">
      <SiteHeader variant="default" />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

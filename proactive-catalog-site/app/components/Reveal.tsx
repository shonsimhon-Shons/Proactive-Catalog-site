"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  /** Skip intersection observer — use above the fold so LCP is not delayed. */
  eager?: boolean;
  /**
   * `card` — soft scroll reveal: fade, slight lift, subtle scale (premium / cinematic).
   * `default` — minimal motion for section chrome and footer.
   */
  variant?: "default" | "card";
};

export function Reveal({
  children,
  className = "",
  delayMs = 0,
  eager = false,
  variant = "default",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (eager) return;
    const el = ref.current;
    if (!el) return;

    const observerOptions =
      variant === "card"
        ? ({
            threshold: 0.08,
            /* Require section to sit a bit higher in view so the reveal reads clearly */
            rootMargin: "0px 0px -5% 0px",
          } as const)
        : ({
            threshold: 0.06,
            rootMargin: "0px 0px 12% 0px",
          } as const);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      observerOptions,
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, variant]);

  const isCard = variant === "card";

  const motionClasses = isCard
    ? visible
      ? "translate-y-0 scale-100 opacity-100"
      : "translate-y-5 scale-[0.96] opacity-0"
    : visible
      ? "translate-y-0 opacity-100"
      : "translate-y-4 opacity-0";

  return (
    <div
      ref={ref}
      className={`transform-gpu transition-[opacity,transform] motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 ${
        isCard
          ? "duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          : "duration-500 ease-out"
      } ${motionClasses} ${className}`}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

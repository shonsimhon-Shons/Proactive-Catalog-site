"use client";

import { useState } from "react";

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
};

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 999,
  size = "md",
}: QuantitySelectorProps) {
  const [draft, setDraft] = useState<string | null>(null);

  const btn =
    size === "sm"
      ? "flex size-8 items-center justify-center rounded-md border border-white/12 bg-brand-ink/60 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/20 hover:text-white active:bg-white/5 disabled:opacity-40"
      : "flex size-9 items-center justify-center rounded-lg border border-white/12 bg-brand-ink/60 text-base font-semibold text-zinc-200 transition-colors hover:border-white/20 hover:text-white active:bg-white/5 disabled:opacity-40";

  const input =
    size === "sm"
      ? "qty-input h-8 w-10 rounded-md border border-white/10 bg-brand-surface text-center text-sm font-semibold tabular-nums text-white outline-none focus:border-brand-accent/40"
      : "qty-input h-9 w-12 rounded-lg border border-white/10 bg-brand-surface text-center text-sm font-semibold tabular-nums text-white outline-none focus:border-brand-accent/40";

  function clamp(n: number) {
    return Math.min(max, Math.max(min, n));
  }

  function commitDraft(raw: string) {
    const parsed = parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
      onChange(min);
    } else {
      onChange(clamp(parsed));
    }
    setDraft(null);
  }

  return (
    <div className="inline-flex items-center gap-1.5" role="group" aria-label="בחירת כמות">
      <button
        type="button"
        className={btn}
        onClick={() => {
          setDraft(null);
          onChange(clamp(value - 1));
        }}
        disabled={value <= min}
        aria-label="הפחת כמות"
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        className={input}
        value={draft ?? String(value)}
        min={min}
        max={max}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => commitDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.currentTarget.blur();
          }
        }}
        aria-label="כמות"
      />
      <button
        type="button"
        className={btn}
        onClick={() => {
          setDraft(null);
          onChange(clamp(value + 1));
        }}
        disabled={value >= max}
        aria-label="הוסף כמות"
      >
        +
      </button>
    </div>
  );
}

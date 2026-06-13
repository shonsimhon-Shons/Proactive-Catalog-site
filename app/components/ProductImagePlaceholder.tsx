import type { ProductCategory } from "@/lib/types/product";

const CATEGORY_ICONS: Partial<Record<ProductCategory, string>> = {
  תאורה: "◈",
  "אינסטלציה חשמלית": "⎔",
  "כלי עבודה": "⚙",
  "חשמל לבית ולתעשייה": "⌂",
  "גינה וחצר": "❋",
  "כבלים ומיגון": "═",
  "מוצרי חשמל": "◎",
  "ציוד טכני וברזל": "▣",
};

type ProductImagePlaceholderProps = {
  category: ProductCategory;
  name: string;
  className?: string;
  large?: boolean;
};

export function ProductImagePlaceholder({
  category,
  name,
  className = "",
  large = false,
}: ProductImagePlaceholderProps) {
  const icon = CATEGORY_ICONS[category] ?? "◆";
  const initial = name.trim().charAt(0) || "P";

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-surface via-brand-ink to-brand-red-deep/40 ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 opacity-[0.35] hero-grid" />
      <div className="relative flex flex-col items-center gap-1 text-brand-accent/70">
        <span className={large ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}>
          {icon}
        </span>
        <span
          className={`font-bold tracking-tight text-white/25 ${large ? "text-3xl" : "text-xl"}`}
        >
          {initial}
        </span>
      </div>
    </div>
  );
}

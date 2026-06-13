import Image from "next/image";
import type { ProductCategory } from "@/lib/types/product";

const CATEGORY_ICONS: Partial<Record<ProductCategory, string>> = {
  תאורה: "◈",
  "אינסטלציה חשמלית": "⎔",
  "כלי עבודה": "⚙",
  "כלי עבודה ידניים": "⚙",
  "חשמל לבית ולתעשייה": "⌂",
  "גינה וחצר": "❋",
  "כבלים ומיגון": "═",
  "מוצרי חשמל": "◎",
  "ציוד טכני וברזל": "▣",
};

/** Outer frame — consistent aspect sizing across cards and detail views. */
export const productImageFrameClass = "relative overflow-hidden";

/**
 * White product surface — all catalog uploads inherit this presentation automatically.
 * All product images use a white frame with object-contain to prevent cropping and keep future uploaded product images clean and centered.
 */
export const productImageSurfaceClass =
  "relative flex h-full w-full items-center justify-center bg-white shadow-[inset_0_0_0_1px_rgba(111,44,27,0.07),0_10px_36px_-22px_rgba(0,0,0,0.5)] ring-1 ring-black/10";

export const productImagePlaceholderFrameClass =
  "relative overflow-hidden bg-gradient-to-br from-brand-surface via-brand-ink to-brand-red-deep/40";

const CARD_IMAGE_PADDING = "p-4 sm:p-5";
const LARGE_IMAGE_PADDING = "p-5 sm:p-6 lg:p-8";

const CARD_IMAGE_SIZES =
  "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";
const LARGE_IMAGE_SIZES = "(max-width: 1024px) 100vw, 50vw";

export type ProductImageProps = {
  category: ProductCategory;
  name: string;
  image?: string | null;
  className?: string;
  large?: boolean;
  /** Subtle hover scale for catalog and featured cards */
  interactive?: boolean;
};

/**
 * Shared product image — use in every product card and detail view.
 * Uploads with `product.image` automatically get a white, padded, object-contain frame.
 */
export function ProductImage({
  category,
  name,
  image = null,
  className = "",
  large = false,
  interactive = false,
}: ProductImageProps) {
  if (image) {
    const paddingClass = large ? LARGE_IMAGE_PADDING : CARD_IMAGE_PADDING;

    return (
      <div className={`${productImageFrameClass} ${className}`}>
        <div className={`${productImageSurfaceClass} ${paddingClass}`}>
          <div
            className={`relative h-full w-full ${
              interactive
                ? "transition-transform duration-300 group-hover:scale-[1.01]"
                : ""
            }`}
          >
            <Image
              src={image}
              alt={name}
              fill
              className="object-contain object-center"
              sizes={large ? LARGE_IMAGE_SIZES : CARD_IMAGE_SIZES}
            />
          </div>
        </div>
      </div>
    );
  }

  const icon = CATEGORY_ICONS[category] ?? "◆";
  const initial = name.trim().charAt(0) || "P";

  return (
    <div
      className={`${productImagePlaceholderFrameClass} flex items-center justify-center ${className}`}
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

/** @deprecated Use ProductImage — legacy alias for imports during the component rename. */
export { ProductImage as ProductImagePlaceholder };

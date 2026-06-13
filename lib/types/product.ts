/**
 * Product domain types — structured for future Supabase migration.
 * TODO: Replace static lib/products.ts with Supabase `products` table queries.
 */

export const PRODUCT_CATEGORIES = [
  "תאורה",
  "אינסטלציה חשמלית",
  "כלי עבודה",
  "כלי עבודה ידניים",
  "חשמל לבית ולתעשייה",
  "גינה וחצר",
  "כבלים ומיגון",
  "מוצרי חשמל",
  "ציוד טכני וברזל",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type ProductStatus = "active" | "hidden";

export type Product = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: ProductCategory;
  shortDescription: string;
  /** ILS, VAT included when hasPrice is true */
  price: number | null;
  hasPrice: boolean;
  image: string | null;
  vatIncluded: true;
  status: ProductStatus;
};

export type OrderLine = {
  productId: string;
  quantity: number;
};

export type CustomerDetails = {
  fullName: string;
  phone: string;
  company: string;
  city: string;
  notes: string;
};

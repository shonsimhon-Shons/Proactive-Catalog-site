import type { Product } from "./types/product";

/** Products that can be added to an order (priced, not quote-only). */
export function isOrderableProduct(product: Product): boolean {
  return product.hasPrice && product.price != null;
}

import type { CustomerDetails, OrderLine, Product } from "./types/product";
import { WHATSAPP_PHONE_NUMBER } from "./config";
import { formatPrice } from "./format";
import { getProductById } from "./products";

export { WHATSAPP_PHONE_NUMBER };

export function buildQuoteWhatsAppMessage(product: Product): string {
  return [
    "שלום, אשמח לקבל הצעת מחיר עבור המוצר:",
    `שם מוצר: ${product.name}`,
    `מק״ט: ${product.sku}`,
    `קטגוריה: ${product.category}`,
  ].join("\n");
}

export function openWhatsApp(message: string): void {
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

export function buildOrderWhatsAppMessage(
  lines: OrderLine[],
  customer: CustomerDetails,
): string {
  const parts: string[] = [
    "שלום, אבקש להמשיך בהזמנה הבאה:",
    "",
    "—— פרטי לקוח ——",
    `שם: ${customer.fullName || "—"}`,
    `טלפון: ${customer.phone || "—"}`,
    `עסק/חברה: ${customer.company || "—"}`,
    `עיר: ${customer.city || "—"}`,
  ];

  if (customer.notes.trim()) {
    parts.push(`הערות: ${customer.notes.trim()}`);
  }

  parts.push("", "—— פריטים ——");

  let lineIndex = 0;
  for (const line of lines) {
    const product = getProductById(line.productId);
    if (!product) continue;
    lineIndex += 1;
    const priceText = product.hasPrice && product.price != null
      ? formatPrice(product.price)
      : "לקבלת הצעת מחיר";
    parts.push(
      `${lineIndex}. ${product.name}`,
      `   מק״ט: ${product.sku}`,
      `   כמות: ${line.quantity}`,
      `   מחיר: ${priceText}`,
    );
  }

  parts.push(
    "",
    "——",
    "אשמח לחזור אליי עם נציג להמשך הטיפול בהזמנה.",
    "תודה,",
    customer.fullName || "לקוח",
  );

  return parts.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encoded}`;
}

export const ABOUT_CONTACT_WHATSAPP_MESSAGE =
  "שלום, אשמח לקבל פרטים נוספים לגבי פרואקטיב אלפא.";

export function buildAboutContactWhatsAppUrl(): string {
  return buildWhatsAppUrl(ABOUT_CONTACT_WHATSAPP_MESSAGE);
}

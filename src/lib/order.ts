import type { CartLine } from "@/lib/cart";
import { getCartSubtotal } from "@/lib/cart";
import { FREE_SHIPPING_FROM, formatPrice, products } from "@/lib/products";

export const ORDER_WHATSAPP = "221774499756";

export function buildOrderMessage(lines: CartLine[], payment: string) {
  const items = lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product
      ? [
          `- ${line.quantity} × ${product.name} (${product.size}) : ${formatPrice(product.price * line.quantity)}`,
        ]
      : [];
  });
  const subtotal = getCartSubtotal(lines, products);
  return [
    "Bonjour Hair By Soda, je souhaite commander :",
    ...items,
    "",
    `Sous-total : ${formatPrice(subtotal)}`,
    subtotal >= FREE_SHIPPING_FROM ? "Livraison : offerte" : "Livraison : frais à confirmer",
    `Paiement : ${payment}`,
    "",
    "Nom :",
    "Adresse de livraison :",
  ].join("\n");
}

export function buildOrderUrl(lines: CartLine[], payment: string) {
  return `https://wa.me/${ORDER_WHATSAPP}?text=${encodeURIComponent(buildOrderMessage(lines, payment))}`;
}

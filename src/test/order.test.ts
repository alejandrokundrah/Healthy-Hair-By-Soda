import { describe, expect, it } from "vitest";
import { buildOrderMessage, buildOrderUrl } from "@/lib/order";

const plain = (text: string) => text.replace(/\s/g, " ");

describe("WhatsApp order", () => {
  it("lists the bag, subtotal and chosen payment method", () => {
    const message = plain(buildOrderMessage([{ productId: "miracle-oil", quantity: 2 }], "Wave"));

    expect(message).toContain("2 × Miracle Oil (100 ml) : 39 000 FCFA");
    expect(message).toContain("Sous-total : 39 000 FCFA");
    expect(message).toContain("Livraison : offerte");
    expect(message).toContain("Paiement : Wave");
  });

  it("opens a chat with the order number", () => {
    const url = buildOrderUrl([{ productId: "miracle-oil", quantity: 1 }], "Orange Money");

    expect(url.startsWith("https://wa.me/221774499756?text=")).toBe(true);
    expect(plain(decodeURIComponent(url))).toContain("Livraison : frais à confirmer");
  });
});

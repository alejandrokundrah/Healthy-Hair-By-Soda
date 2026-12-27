import { describe, expect, it } from "vitest";
import { addCartLine, getCartCount, getCartSubtotal, setCartLineQuantity } from "@/lib/cart";

const catalog = [
  { id: "shampoo", price: 28 },
  { id: "conditioner", price: 29 },
];

describe("shopping bag", () => {
  it("adds a new product and increments an existing product", () => {
    const withShampoo = addCartLine([], "shampoo");
    const withTwo = addCartLine(withShampoo, "shampoo");

    expect(withTwo).toEqual([{ productId: "shampoo", quantity: 2 }]);
    expect(getCartCount(withTwo)).toBe(2);
  });

  it("removes a line when its quantity reaches zero", () => {
    const lines = [{ productId: "shampoo", quantity: 1 }];
    expect(setCartLineQuantity(lines, "shampoo", 0)).toEqual([]);
  });

  it("calculates the subtotal from current quantities and catalog prices", () => {
    const lines = [
      { productId: "shampoo", quantity: 2 },
      { productId: "conditioner", quantity: 1 },
    ];
    expect(getCartSubtotal(lines, catalog)).toBe(85);
  });
});

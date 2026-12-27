export type CartLine = {
  productId: string;
  quantity: number;
};

export function addCartLine(lines: CartLine[], productId: string): CartLine[] {
  const existing = lines.find((line) => line.productId === productId);
  if (existing) {
    return lines.map((line) =>
      line.productId === productId ? { ...line, quantity: line.quantity + 1 } : line,
    );
  }
  return [...lines, { productId, quantity: 1 }];
}

export function setCartLineQuantity(
  lines: CartLine[],
  productId: string,
  quantity: number,
): CartLine[] {
  if (quantity <= 0) {
    return lines.filter((line) => line.productId !== productId);
  }
  return lines.map((line) => (line.productId === productId ? { ...line, quantity } : line));
}

export function getCartCount(lines: CartLine[]) {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function getCartSubtotal(
  lines: CartLine[],
  catalog: ReadonlyArray<{ id: string; price: number }>,
) {
  return lines.reduce((total, line) => {
    const product = catalog.find((item) => item.id === line.productId);
    return total + (product?.price ?? 0) * line.quantity;
  }, 0);
}

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type SetStateAction,
  type ReactNode,
} from "react";
import type { CartLine } from "@/lib/cart";

const ShopContext = createContext<{
  cart: CartLine[];
  setCart: Dispatch<SetStateAction<CartLine[]>>;
} | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  return <ShopContext.Provider value={{ cart, setCart }}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("ShopProvider is required");
  return shop;
}

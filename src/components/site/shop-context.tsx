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
  bagOpen: boolean;
  setBagOpen: Dispatch<SetStateAction<boolean>>;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
} | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const toggleWishlist = (id: string) =>
    setWishlist((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  return (
    <ShopContext.Provider value={{ cart, setCart, bagOpen, setBagOpen, wishlist, toggleWishlist }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("ShopProvider is required");
  return shop;
}

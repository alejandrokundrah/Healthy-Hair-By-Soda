import productImage from "@/assets/product.webp.asset.json";

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  size: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  badge?: string;
  concerns: string[];
};

export const productImageUrl = productImage.url;

export const products: Product[] = [
  {
    id: "ketomac-scalp-shampoo",
    name: "Ketomac Scalp Care Shampoo",
    category: "Scalp care",
    description: "A gentle, balancing cleanse for a fresh, comfortable scalp.",
    size: "300 ml",
    price: 28,
    rating: 4.9,
    reviews: 186,
    badge: "Bestseller",
    concerns: ["Scalp care", "All hair"],
  },
  {
    id: "hydra-quench-shampoo",
    name: "Hydra Quench Shampoo",
    category: "Hydration",
    description: "Weightless moisture that leaves hair soft, glossy and supple.",
    size: "300 ml",
    price: 26,
    rating: 4.8,
    reviews: 142,
    badge: "Bestseller",
    concerns: ["Dryness", "Frizz", "All hair"],
  },
  {
    id: "repair-restore-conditioner",
    name: "Repair & Restore Conditioner",
    category: "Repair",
    description: "Rich conditioning care for stronger, smoother-looking lengths.",
    size: "300 ml",
    price: 29,
    rating: 4.9,
    reviews: 204,
    concerns: ["Damage", "Dryness", "All hair"],
  },
  {
    id: "volume-lift-treatment",
    name: "Volume Lift Treatment",
    category: "Volume",
    description: "A light-touch treatment for fuller-looking, airy hair.",
    size: "200 ml",
    price: 32,
    rating: 4.7,
    reviews: 98,
    badge: "New",
    concerns: ["Volume", "All hair"],
  },
  {
    id: "smoothing-leave-in-milk",
    name: "Smoothing Leave-In Milk",
    category: "Frizz control",
    description: "Silky daily protection for manageable, touchably soft hair.",
    size: "200 ml",
    price: 24,
    rating: 4.8,
    reviews: 167,
    badge: "New",
    concerns: ["Frizz", "Dryness", "All hair"],
  },
  {
    id: "color-guard-cleanser",
    name: "Color Guard Cleanser",
    category: "Color care",
    description: "A low-foam cleanse that keeps color-treated hair luminous.",
    size: "300 ml",
    price: 27,
    rating: 4.8,
    reviews: 121,
    badge: "New",
    concerns: ["Color care", "Dryness", "All hair"],
  },
  {
    id: "curl-define-cream",
    name: "Curl Define Cream",
    category: "Curl care",
    description: "Soft definition and lasting moisture for curls and coils.",
    size: "250 ml",
    price: 25,
    rating: 4.9,
    reviews: 156,
    concerns: ["Curls", "Frizz", "Dryness", "All hair"],
  },
  {
    id: "shine-finish-hair-oil",
    name: "Shine Finish Hair Oil",
    category: "Finishing",
    description: "A featherlight gloss for polished ends without heaviness.",
    size: "100 ml",
    price: 30,
    rating: 4.7,
    reviews: 89,
    concerns: ["Damage", "Color care", "All hair"],
  },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(value);
}

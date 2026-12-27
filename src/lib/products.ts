import botanicalOil from "@/assets/botanical-oil.png.asset.json";
import botanicShampoo from "@/assets/botanic-shampoo.png.asset.json";
import hydratingSpray from "@/assets/hydrating-spray.png.asset.json";
import miracleOil from "@/assets/miracle-oil.png.asset.json";
import hairButter from "@/assets/whipped-hair-butter.png.asset.json";

export type Product = {
  id: string;
  image: string;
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

export const productImageUrl = botanicShampoo.url;

export const products: Product[] = [
  {
    id: "macerat-huileux",
    name: "Macérat Huileux",
    category: "Scalp care",
    description: "A botanical oil ritual for your scalp and lengths.",
    size: "60 ml",
    price: 28,
    rating: 4.9,
    reviews: 186,
    badge: "Bestseller",
    concerns: ["Scalp care", "Damage", "All hair"],
    image: botanicalOil.url,
  },
  {
    id: "shampoing-botanic",
    name: "Shampoing Botanic",
    category: "Cleansing",
    description: "A fresh cleansing ritual to wash away everyday buildup.",
    size: "500 ml",
    price: 26,
    rating: 4.8,
    reviews: 142,
    badge: "Bestseller",
    concerns: ["Scalp care", "Color care", "All hair"],
    image: botanicShampoo.url,
  },
  {
    id: "spray-hydratant",
    name: "Spray Hydratant",
    category: "Hydration",
    description: "A lightweight moisture mist for your daily styling ritual.",
    size: "250 ml",
    price: 29,
    rating: 4.9,
    reviews: 204,
    concerns: ["Dryness", "Frizz", "Curls", "All hair"],
    image: hydratingSpray.url,
  },
  {
    id: "miracle-oil",
    name: "Miracle Oil",
    category: "Oil care",
    description: "A nourishing oil to complete your haircare ritual.",
    size: "100 ml",
    price: 32,
    rating: 4.7,
    reviews: 98,
    badge: "New",
    concerns: ["Damage", "Dryness", "All hair"],
    image: miracleOil.url,
  },
  {
    id: "beurre-fouette-capillaire",
    name: "Beurre Fouetté Capillaire",
    category: "Curl care",
    description: "Whipped hair butter for a rich moisture ritual through curls and coils.",
    size: "150 ml",
    price: 24,
    rating: 4.8,
    reviews: 167,
    badge: "New",
    concerns: ["Curls", "Frizz", "Dryness", "All hair"],
    image: hairButter.url,
  },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(value);
}

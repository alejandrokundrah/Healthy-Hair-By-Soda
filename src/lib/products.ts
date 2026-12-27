const botanicalOil = "/images/botanical-oil.png";
const botanicShampoo = "/images/botanic-shampoo.png";
const hydratingSpray = "/images/hydrating-spray.png";
const miracleOil = "/images/miracle-oil.png";
const hairButter = "/images/whipped-hair-butter.png";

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

export const productImageUrl = botanicShampoo;

export const products: Product[] = [
  {
    id: "macerat-huileux",
    name: "Macérat Huileux",
    category: "Soin du cuir chevelu",
    description: "Un rituel d’huiles botaniques pour le cuir chevelu et les longueurs.",
    size: "60 ml",
    price: 17000,
    rating: 4.9,
    reviews: 186,
    badge: "Best-seller",
    concerns: ["Soin du cuir chevelu", "Cheveux abîmés", "Tous les cheveux"],
    image: botanicalOil,
  },
  {
    id: "shampoing-botanic",
    name: "Shampoing Botanic",
    category: "Nettoyage",
    description: "Un nettoyage frais qui élimine les résidus du quotidien.",
    size: "500 ml",
    price: 16000,
    rating: 4.8,
    reviews: 142,
    badge: "Best-seller",
    concerns: ["Soin du cuir chevelu", "Cheveux colorés", "Tous les cheveux"],
    image: botanicShampoo,
  },
  {
    id: "spray-hydratant",
    name: "Spray Hydratant",
    category: "Hydratation",
    description: "Une brume hydratante légère pour votre coiffage quotidien.",
    size: "250 ml",
    price: 18000,
    rating: 4.9,
    reviews: 204,
    concerns: ["Sécheresse", "Frisottis", "Boucles", "Tous les cheveux"],
    image: hydratingSpray,
  },
  {
    id: "miracle-oil",
    name: "Miracle Oil",
    category: "Huile capillaire",
    description: "Une huile nourrissante pour compléter votre routine capillaire.",
    size: "100 ml",
    price: 19500,
    rating: 4.7,
    reviews: 98,
    badge: "Nouveau",
    concerns: ["Cheveux abîmés", "Sécheresse", "Tous les cheveux"],
    image: miracleOil,
  },
  {
    id: "beurre-fouette-capillaire",
    name: "Beurre Fouetté Capillaire",
    category: "Soin des boucles",
    description:
      "Un beurre capillaire fouetté qui hydrate richement les cheveux bouclés et crépus.",
    size: "150 ml",
    price: 14500,
    rating: 4.8,
    reviews: 167,
    badge: "Nouveau",
    concerns: ["Boucles", "Frisottis", "Sécheresse", "Tous les cheveux"],
    image: hairButter,
  },
];

// Orders from this amount (FCFA) ship free.
export const FREE_SHIPPING_FROM = 30000;

export function formatPrice(value: number) {
  return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(value)}\u00a0FCFA`;
}

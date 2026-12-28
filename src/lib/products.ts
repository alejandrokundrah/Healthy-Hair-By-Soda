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
  details: string[];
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
    description:
      "Une huile aux plantes naturelles qui nourrit le cuir chevelu, renforce les cheveux et favorise la pousse.",
    details: [
      "Une huile aux plantes naturelles en flacon de 60 ml, pensée pour le cuir chevelu et les longueurs.",
      "Elle nourrit le cuir chevelu, renforce les cheveux et favorise la pousse. Son embout fin permet de cibler le cuir chevelu.",
      "Dans votre routine, elle complète le Shampoing Botanic et le Spray Hydratant.",
    ],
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
    description:
      "Un shampoing détoxifiant et purifiant, sans sulfate ni parabène, qui élimine les impuretés et nourrit en profondeur.",
    details: [
      "Un shampoing détoxifiant et purifiant, sans sulfate et sans parabène, au format généreux de 500 ml avec flacon pompe.",
      "Il élimine les impuretés et nourrit en profondeur, pour des cheveux forts, propres, sains et soyeux.",
      "C’est la première étape de votre routine, avant d’hydrater vos longueurs.",
    ],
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
    description:
      "Un spray à l’eau de génépi qui hydrate en profondeur, apporte de la brillance, démêle et facilite le coiffage.",
    details: [
      "Un spray hydratant à l’eau de génépi, en flacon vaporisateur de 250 ml.",
      "Il hydrate en profondeur, apporte de la brillance et facilite le coiffage. Il démêle, nourrit et protège, pour des cheveux plus doux et plus forts.",
      "Il accompagne votre coiffage au quotidien, seul ou avant le Beurre Fouetté Capillaire.",
    ],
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
    description:
      "Un soin capillaire naturel en spray qui nourrit, renforce les cheveux et stimule leur pousse.",
    details: [
      "Un soin capillaire naturel en flacon spray de 100 ml.",
      "Cette huile nourrit, renforce et stimule la pousse des cheveux.",
      "Elle complète votre routine après le lavage et l’hydratation.",
    ],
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
      "Un beurre fouetté qui nourrit en profondeur, scelle l’hydratation et protège les cheveux secs, crépus et bouclés.",
    details: [
      "Un beurre capillaire fouetté en pot de 150 ml, pour les cheveux secs, crépus et bouclés.",
      "Il nourrit en profondeur, scelle l’hydratation et protège la fibre capillaire.",
      "Appliquez-le dans votre routine après le Spray Hydratant pour garder l’hydratation plus longtemps.",
    ],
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

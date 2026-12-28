import { useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  Menu,
  Minus,
  Music2,
  Plus,
  Quote,
  Search,
  ShoppingBag,
  Star,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { DropletArt, HerbArt, ShowerArt } from "@/components/site/ritual-icons";
import { BrandLogo } from "@/components/site/brand-logo";
import { ContactInfo } from "@/components/site/contact-info";
import { PaymentMethods } from "@/components/site/payment-methods";
import { SenegalFlag } from "@/components/site/senegal-flag";
import { useShop } from "@/components/site/shop-context";
import { addCartLine, getCartCount, getCartSubtotal, setCartLineQuantity } from "@/lib/cart";
import {
  FREE_SHIPPING_FROM,
  formatPrice,
  productImageUrl,
  products,
  type Product,
} from "@/lib/products";
import { cn } from "@/lib/utils";

const heroImage = "/images/botanic-shampoo.png";
const spotlightImage = "/images/hydrating-spray.png";
// Photo: Adam Winger, https://unsplash.com/photos/hairstylist-blow-drying-client-hair-FkAZqQJTbXM
const salonImage =
  "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?fm=jpg&q=75&w=1200&auto=format&fit=crop";
const editorialImage = "/images/whipped-hair-butter.png";
// Photo: Ivan Aviles, https://unsplash.com/photos/a-woman-with-curly-hair-posing-for-a-picture-z9r0fPD-z0U
const curlsImage =
  "https://images.unsplash.com/photo-1739825353871-2b9c6716142a?fm=jpg&q=75&w=1200&auto=format&fit=crop";
// Photo: Joel Muniz, https://unsplash.com/photos/a-woman-with-her-hair-blowing-in-the-wind-2rfjER8oSrw
const frizzImage =
  "https://images.unsplash.com/photo-1704311167385-e42095130238?fm=jpg&q=75&w=1200&auto=format&fit=crop";
// Photo: Sasun Bughdaryan, https://unsplash.com/photos/woman-examining-split-ends-of-hair-with-magnifying-glass-SVj9PxypDtc
const damageImage =
  "https://images.unsplash.com/photo-1769029257460-7052dc5c1731?fm=jpg&q=75&w=1200&auto=format&fit=crop";
// Photo: Elisaveta Bunduche, https://unsplash.com/photos/woman-shaking-head-with-vibrant-orange-hair-_HeMXvG5zW4
const colorImage =
  "https://images.unsplash.com/photo-1778500505353-6b0105cd6a8c?fm=jpg&q=75&w=1200&auto=format&fit=crop";

const concerns = [
  {
    name: "Boucles",
    title: "Cheveux bouclés et crépus",
    description: "Définition, hydratation et tenue souple.",
    image: curlsImage,
  },
  {
    name: "Frisottis",
    title: "Frisottis et mèches rebelles",
    description: "Des cheveux lisses, sans lourdeur.",
    image: frizzImage,
  },
  {
    name: "Cheveux abîmés",
    title: "Secs et abîmés",
    description: "Des longueurs visiblement plus fortes.",
    image: damageImage,
  },
  {
    name: "Cheveux colorés",
    title: "Cheveux colorés",
    description: "Couleur lumineuse, brillance durable.",
    image: colorImage,
  },
];

const testimonials = [
  {
    quote:
      "La gamme Shampoing Botanic est devenue mon réflexe pour les clientes qui veulent de la douceur sans perdre le mouvement. Le résultat est toujours magnifique.",
    name: "Maya Rodriguez",
    role: "Coloriste · Studio M",
    initials: "MR",
  },
  {
    quote:
      "Le Macérat Huileux laisse le cuir chevelu frais et les longueurs étonnamment douces. Il a sa place à mon bac.",
    name: "Aisha Bennett",
    role: "Gérante de salon · The Curl Room",
    initials: "AB",
  },
  {
    quote:
      "La brume Spray Hydratant facilite le démêlage. Mes clientes voient la différence avant même de quitter le fauteuil.",
    name: "Elena Rossi",
    role: "Coiffeuse · Atelier Hair",
    initials: "ER",
  },
];

const journalStories = [
  {
    title: "Eau calcaire et cheveux : que se passe-t-il vraiment ?",
    category: "Santé du cheveu",
    readTime: "5 min de lecture",
    image: editorialImage,
  },
  {
    title: "Le guide de la coiffeuse pour un meilleur jour de lavage",
    category: "Rituels",
    readTime: "4 min de lecture",
    image: salonImage,
  },
  {
    title: "Composer une routine que vos cheveux vont adorer",
    category: "Conseil d’experte",
    readTime: "6 min de lecture",
    image: spotlightImage,
  },
];

const faqs = [
  {
    question: "Quelle gamme Hair By Soda convient à mes cheveux ?",
    answer:
      "Partez de votre besoin principal plutôt que de votre type de cheveux : Shampoing Botanic pour nettoyer, Spray Hydratant pour hydrater, Macérat Huileux pour le cuir chevelu, Beurre Fouetté Capillaire pour les boucles. Vous pouvez les combiner selon votre cuir chevelu et vos longueurs.",
  },
  {
    question: "Puis-je utiliser ces produits sur cheveux colorés ?",
    answer:
      "Lisez le mode d’emploi de chaque produit et demandez conseil à votre coiffeuse avant d’ajouter un produit à une routine pour cheveux colorés.",
  },
  {
    question: "À quelle fréquence me laver les cheveux ?",
    answer:
      "Il n’y a pas de règle unique. Lavez-les quand le cuir chevelu est gras ou chargé en produit, selon votre texture et votre mode de vie. Appliquez le shampoing sur le cuir chevelu et l’après-shampoing sur les longueurs et pointes.",
  },
  {
    question: "Les formules conviennent-elles aux cheveux bouclés et crépus ?",
    answer:
      "Oui. Le Beurre Fouetté Capillaire est conçu pour les cheveux bouclés et crépus, et le Shampoing Botanic nettoie en douceur. Après le lavage, utilisez votre technique préférée pour définir les boucles.",
  },
  {
    question: "Proposez-vous des produits pour les salons ?",
    answer:
      "Notre collection professionnelle est pensée pour le bac et le coiffage. Contactez l’équipe salon pour les formats, les formations et l’approvisionnement.",
  },
];

function SectionHeading({ title, subtitle }: { title: ReactNode; subtitle?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
      <h2 className="font-display text-4xl leading-[0.95] font-medium tracking-[-0.025em] text-primary sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

type ProductCardProps = {
  product: Product;
  wishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
};

function ProductCard({
  product,
  wishlisted,
  onToggleWishlist,
  onAdd,
  onQuickView,
}: ProductCardProps) {
  return (
    <article className="group w-[78vw] max-w-[280px] shrink-0 snap-start sm:w-[280px]">
      <div className="relative aspect-[4/4.8] overflow-hidden rounded-2xl border border-border/70 bg-card">
        {product.badge ? (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-secondary px-3 py-1 text-[0.62rem] font-bold tracking-[0.12em] text-secondary-foreground uppercase">
            {product.badge}
          </span>
        ) : null}
        <button
          type="button"
          className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition hover:bg-accent"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={`${wishlisted ? "Retirer" : "Ajouter"} ${product.name} ${wishlisted ? "des" : "aux"} favoris`}
          aria-pressed={wishlisted}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-primary text-primary")} />
        </button>
        <Link
          to="/products/$productId"
          params={{ productId: product.id }}
          className="h-full w-full cursor-pointer"
          aria-label={`Voir ${product.name}`}
        >
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-contain p-5 mix-blend-multiply transition duration-500 group-hover:scale-105"
          />
        </Link>
        <Button
          type="button"
          size="icon"
          className="absolute right-3 bottom-3 h-11 w-11 rounded-full shadow-md"
          onClick={() => onAdd(product)}
          aria-label={`Ajouter ${product.name} au panier`}
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>
      <div className="pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] text-primary uppercase">
            {product.category}
          </p>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-star text-star" />
            {product.rating.toLocaleString("fr-FR")} <span>({product.reviews})</span>
          </span>
        </div>
        <Link
          to="/products/$productId"
          params={{ productId: product.id }}
          className="mt-2 cursor-pointer text-left font-display text-[1.45rem] leading-tight font-semibold text-foreground hover:text-primary"
        >
          {product.name}
        </Link>
        <p className="mt-2 min-h-10 text-xs leading-5 text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-base font-bold text-foreground">{formatPrice(product.price)}</span>
          {product.compareAt ? (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.compareAt)}
            </span>
          ) : null}
          <span className="ml-auto text-xs text-muted-foreground">{product.size}</span>
        </div>
      </div>
    </article>
  );
}

type ProductCarouselProps = Omit<ProductCardProps, "product" | "wishlisted"> & {
  items: Product[];
  wishlist: string[];
};

function ProductCarousel({
  items,
  wishlist,
  onToggleWishlist,
  onAdd,
  onQuickView,
}: ProductCarouselProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => {
    scroller.current?.scrollBy({ left: direction * 610, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {items.length > 1 ? (
        <div className="mb-6 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={() => scroll(-1)}
            aria-label="Faire défiler vers la gauche"
          >
            <ChevronLeft />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={() => scroll(1)}
            aria-label="Faire défiler vers la droite"
          >
            <ChevronRight />
          </Button>
        </div>
      ) : null}
      <div
        ref={scroller}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
      >
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wishlisted={wishlist.includes(product.id)}
            onToggleWishlist={onToggleWishlist}
            onAdd={onAdd}
            onQuickView={onQuickView}
          />
        ))}
      </div>
    </div>
  );
}

export function HomePage() {
  const { cart, setCart } = useShop();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [activeConcern, setActiveConcern] = useState("Tous les cheveux");

  const cartLines = useMemo(
    () =>
      cart.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId);
        return product ? [{ ...line, product }] : [];
      }),
    [cart],
  );
  const cartCount = getCartCount(cart);
  const subtotal = getCartSubtotal(cart, products);
  const searchResults = products.filter((product) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return `${product.name} ${product.category} ${product.description}`
      .toLowerCase()
      .includes(query);
  });
  const favouriteProducts =
    activeConcern === "Tous les cheveux"
      ? products.slice(0, 5)
      : products.filter((product) => product.concerns.includes(activeConcern));

  const addProduct = (product: Product) => {
    setCart((lines) => addCartLine(lines, product.id));
    setCartOpen(true);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const chooseConcern = (concern: string) => {
    setActiveConcern(concern);
    scrollToSection("favourites");
  };

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background">
      <div className="bg-plum px-4 py-2.5 text-center text-[0.68rem] font-semibold tracking-[0.12em] text-plum-foreground uppercase">
        Livraison offerte dès {formatPrice(FREE_SHIPPING_FROM)}{" "}
        <span className="mx-2 opacity-50">•</span> Garantie beaux cheveux 30 jours
      </div>

      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 py-4 sm:px-6 lg:px-10">
          <div className="flex items-center">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu />
            </Button>
            <nav
              className="hidden items-center gap-7 text-xs font-semibold lg:flex"
              aria-label="Navigation principale"
            >
              <a className="transition hover:text-primary" href="#bestsellers">
                Boutique
              </a>
              <a className="transition hover:text-primary" href="#concerns">
                Besoins
              </a>
              <a className="transition hover:text-primary" href="#about">
                Notre histoire
              </a>
              <a className="transition hover:text-primary" href="#journal">
                Journal
              </a>
            </nav>
          </div>
          <Link
            to="/"
            aria-label="Accueil Hair By Soda"
            className="flex items-center gap-2 text-primary"
          >
            <BrandLogo />
            <SenegalFlag />
          </Link>
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setSearchOpen(true)}
              aria-label="Rechercher un produit"
            >
              <Search />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="relative rounded-full"
              onClick={() => setCartOpen(true)}
              aria-label={`Ouvrir le panier (${cartCount} articles)`}
            >
              <ShoppingBag />
              {cartCount > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[0.62rem] font-bold text-primary-foreground">
                  {cartCount}
                </span>
              ) : null}
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section
          className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-6 sm:pt-6 lg:px-10"
          aria-label="Collection à la une"
        >
          <div className="relative isolate min-h-[560px] overflow-hidden rounded-[1.75rem] bg-secondary sm:min-h-[620px] lg:min-h-[650px]">
            <img
              src={heroImage}
              alt="Hair By Soda Shampoing Botanic"
              width={414}
              height={1262}
              className="absolute top-7 left-[8%] h-[210px] w-[36%] object-contain md:top-[9%] md:left-[8%] md:h-[82%] md:w-[32%]"
              fetchPriority="high"
            />
            <img
              src={products[0]?.image}
              alt="Hair By Soda Macérat Huileux"
              width={392}
              height={1271}
              className="absolute top-16 left-[47%] h-[174px] w-[24%] object-contain md:top-[24%] md:left-[32%] md:h-[60%] md:w-[16%]"
            />
            <div className="relative z-10 flex min-h-[560px] items-end p-7 max-md:pt-[270px] sm:min-h-[620px] sm:p-12 sm:max-md:pt-[270px] sm:max-md:pb-16 md:items-center md:justify-end lg:min-h-[650px] lg:p-20">
              <div className="max-w-xl text-foreground md:max-w-lg md:text-foreground">
                <p className="mb-4 text-xs font-bold tracking-[0.28em] uppercase md:text-primary">
                  Des soins de salon, pensés pour vous
                </p>
                <h1 className="font-display text-5xl leading-[0.88] font-medium tracking-[-0.035em] sm:text-6xl lg:text-7xl">
                  La beauté rend <br /> le monde <br /> <span className="italic">parfait.</span>
                </h1>
                <p className="mt-6 max-w-md text-sm leading-6 opacity-90 sm:text-base">
                  Des soins attentionnés pour un cuir chevelu plus sain, des longueurs plus douces
                  et vos plus beaux cheveux.
                </p>
                <Button
                  type="button"
                  size="lg"
                  className="mt-7 rounded-full px-7"
                  onClick={() => scrollToSection("bestsellers")}
                >
                  Voir les best-sellers <ArrowRight />
                </Button>
              </div>
            </div>
            <div className="absolute bottom-5 left-5 hidden rounded-full bg-background/85 px-4 py-2 text-[0.65rem] font-bold tracking-[0.16em] text-primary uppercase backdrop-blur sm:block">
              Rituels capillaires professionnels
            </div>
          </div>
        </section>

        <section
          className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-10 sm:grid-cols-3 sm:px-6 sm:py-14"
          aria-label="Nos engagements"
        >
          {[
            {
              title: "Formules inspirées des salons",
              text: "Les gestes du salon, à la maison.",
              Art: ShowerArt,
              tint: "bg-secondary",
            },
            {
              title: "Ingrédients choisis avec soin",
              text: "Une attention portée à chaque formule.",
              Art: HerbArt,
              tint: "bg-mint",
            },
            {
              title: "Pour chaque routine capillaire",
              text: "Du lavage au coiffage.",
              Art: DropletArt,
              tint: "bg-butter",
            },
          ].map(({ title, text, Art, tint }) => (
            <div
              key={title}
              className={cn(
                "flex items-center gap-4 rounded-3xl p-5 sm:flex-col sm:p-7 sm:text-center",
                tint,
              )}
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-background shadow-sm">
                <Art className="h-9 w-9" />
              </span>
              <div>
                <h3 className="font-display text-2xl leading-tight font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-foreground/70">{text}</p>
              </div>
            </div>
          ))}
        </section>

        <section id="bestsellers" className="scroll-mt-28 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Best-sellers"
              subtitle="Les soins que notre communauté adopte, lavage après lavage."
            />
            <ProductCarousel
              items={products.slice(0, 5)}
              wishlist={wishlist}
              onToggleWishlist={toggleWishlist}
              onAdd={addProduct}
              onQuickView={setQuickView}
            />
          </div>
        </section>

        <section
          className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10"
          aria-label="Nos rituels à la une"
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <article className="relative min-h-[360px] overflow-hidden rounded-3xl bg-peach p-7 md:row-span-2 lg:col-span-2">
              <div className="relative z-10 max-w-[13rem]">
                <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  Macérat Huileux
                </p>
                <h3 className="mt-3 font-display text-4xl leading-none font-semibold">
                  Un nouveau départ pour le cuir chevelu.
                </h3>
                <p className="mt-4 text-sm leading-6 text-foreground/70">
                  Un rituel d’huiles botaniques pour le cuir chevelu et les longueurs.
                </p>
                <Button asChild className="mt-6 rounded-full" size="sm">
                  <a href="#new-arrivals">Soins du cuir chevelu</a>
                </Button>
              </div>
              <img
                src={products[0]?.image}
                alt="Macérat Huileux"
                loading="lazy"
                className="absolute -right-10 -bottom-24 w-[85%] max-w-md rotate-[-18deg] mix-blend-multiply"
              />
            </article>
            <article className="relative min-h-[270px] overflow-hidden rounded-3xl bg-butter p-6">
              <div className="relative z-10 max-w-[10rem]">
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                  Hydrater
                </p>
                <h3 className="mt-2 font-display text-3xl leading-none font-semibold">
                  Désaltérez vos cheveux secs.
                </h3>
                <a
                  href="#concerns"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary"
                >
                  Découvrir l’hydratation <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <img
                src={products[1]?.image}
                alt="Shampoing Botanic"
                loading="lazy"
                className="absolute -right-12 -bottom-20 w-64 rotate-12 mix-blend-multiply"
              />
            </article>
            <article className="relative min-h-[270px] overflow-hidden rounded-3xl bg-mint p-6">
              <div className="relative z-10 max-w-[10rem]">
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Lisser</p>
                <h3 className="mt-2 font-display text-3xl leading-none font-semibold">
                  Moins de frisottis. Plus de souplesse.
                </h3>
                <a
                  href="#favourites"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary"
                >
                  Voir les soins lissants <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <img
                src={products[2]?.image}
                alt="Spray Hydratant"
                loading="lazy"
                className="absolute -right-12 -bottom-20 w-64 rotate-12 mix-blend-multiply"
              />
            </article>
            <article className="relative min-h-[250px] overflow-hidden rounded-3xl bg-blush p-7 md:col-span-2 lg:col-span-2">
              <div className="relative z-10 max-w-xs">
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                  Réparer
                </p>
                <h3 className="mt-2 font-display text-3xl leading-none font-semibold">
                  Vos longueurs réparées avec soin.
                </h3>
                <a
                  href="#favourites"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary"
                >
                  Composer mon rituel réparateur <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <img
                src={products[4]?.image}
                alt="Beurre Fouetté Capillaire"
                loading="lazy"
                className="absolute -right-4 -bottom-32 w-80 rotate-[70deg] mix-blend-multiply"
              />
            </article>
          </div>
        </section>

        <section id="new-arrivals" className="scroll-mt-28 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Nouveautés"
              subtitle="Des nouveautés pour votre salle de bain et vos prochaines belles journées capillaires."
            />
            <ProductCarousel
              items={products.slice(2)}
              wishlist={wishlist}
              onToggleWishlist={toggleWishlist}
              onAdd={addProduct}
              onQuickView={setQuickView}
            />
          </div>
        </section>

        <section id="about" className="scroll-mt-28 bg-secondary/40 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Sous les projecteurs"
              subtitle="Les personnes, les produits et les petits moments qui rendent un rituel unique."
            />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="relative min-h-[540px] overflow-hidden rounded-3xl md:row-span-2">
                <img
                  src={spotlightImage}
                  alt="Hair By Soda Spray Hydratant"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full bg-blush object-contain p-10"
                />
                <div className="absolute inset-0 bg-linear-to-t from-foreground/75 via-transparent to-transparent" />
                <div className="absolute right-0 bottom-0 left-0 p-7 text-primary-foreground sm:p-9">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase">
                    La sélection confiance
                  </p>
                  <h3 className="mt-3 max-w-md font-display text-4xl leading-none font-medium sm:text-5xl">
                    De beaux cheveux vont à tout le monde.
                  </h3>
                  <Button asChild variant="secondary" className="mt-6 rounded-full">
                    <a href="#journal">
                      Notre histoire <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>
              <article className="relative min-h-[280px] overflow-hidden rounded-3xl bg-peach p-7">
                <div className="relative z-10 max-w-[12rem]">
                  <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                    Réparation sublime
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-none font-semibold">
                    Une douceur qui se sent.
                  </h3>
                  <Button asChild size="sm" className="mt-5 rounded-full">
                    <a href="#bestsellers">Acheter</a>
                  </Button>
                </div>
                <img
                  src={products[3]?.image}
                  alt="Hair By Soda Miracle Oil"
                  loading="lazy"
                  className="absolute -right-16 -bottom-24 w-80 rotate-[-24deg] mix-blend-multiply"
                />
              </article>
              <article className="relative min-h-[280px] overflow-hidden rounded-3xl">
                <img
                  src={salonImage}
                  alt="Coiffeuse séchant les cheveux d’une cliente"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-r from-foreground/70 to-transparent" />
                <div className="relative z-10 flex h-full max-w-[14rem] flex-col justify-end p-7 text-primary-foreground">
                  <p className="text-xs font-bold tracking-[0.18em] uppercase">
                    Rituel hydratation
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-none font-medium">
                    Hydratés, de la racine à la pointe.
                  </h3>
                  <Button asChild size="sm" variant="secondary" className="mt-5 w-fit rounded-full">
                    <a href="#concerns">Voir les soins</a>
                  </Button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="concerns" className="scroll-mt-28 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Choisir selon vos besoins"
              subtitle="Vos cheveux sont uniques. Partez de leurs besoins du moment pour composer votre rituel."
            />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {concerns.map((concern) => (
                <button
                  type="button"
                  key={concern.name}
                  className="group cursor-pointer text-left"
                  onClick={() => chooseConcern(concern.name)}
                  aria-label={`Voir les produits : ${concern.title}`}
                >
                  <div className="aspect-[4/3.4] overflow-hidden rounded-2xl">
                    <img
                      src={concern.image}
                      alt={concern.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 pt-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-foreground">
                        {concern.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {concern.description}
                      </p>
                    </div>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button
                type="button"
                className="rounded-full"
                onClick={() => chooseConcern("Tous les cheveux")}
              >
                Tous les soins capillaires <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        <section id="favourites" className="scroll-mt-28 bg-secondary/40 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Les préférés de nos clientes"
              subtitle={
                activeConcern === "Tous les cheveux"
                  ? "Les formules les plus aimées, choisies par notre communauté au quotidien."
                  : `Rituels recommandés (${activeConcern.toLowerCase()}), choisis dans notre collection professionnelle.`
              }
            />
            {activeConcern !== "Tous les cheveux" ? (
              <div className="mb-6 flex justify-center">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => setActiveConcern("Tous les cheveux")}
                >
                  {activeConcern}{" "}
                  <span className="ml-1" aria-hidden="true">
                    ×
                  </span>
                  <span className="sr-only">Retirer le filtre</span>
                </Button>
              </div>
            ) : null}
            {favouriteProducts.length > 0 ? (
              <ProductCarousel
                items={favouriteProducts}
                wishlist={wishlist}
                onToggleWishlist={toggleWishlist}
                onAdd={addProduct}
                onQuickView={setQuickView}
              />
            ) : (
              <p className="py-10 text-center text-muted-foreground">
                Aucun produit ne correspond encore à ce besoin.
              </p>
            )}
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title={
                <>
                  L’avis des <br /> professionnels
                </>
              }
              subtitle="Des routines réelles, des avis sincères et de beaux résultats en salon."
            />
            <div className="grid gap-5 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.name}
                  className="flex flex-col rounded-2xl bg-secondary/55 p-7 sm:p-8"
                >
                  <Quote className="h-10 w-10 fill-primary/15 text-primary" />
                  <blockquote className="mt-6 flex-1 text-sm leading-7 text-foreground/80">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground">
                      {testimonial.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-bold">{testimonial.name}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {testimonial.role}
                      </span>
                      <span className="mt-1 flex gap-0.5 text-star" aria-label="5 étoiles sur 5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="h-3 w-3 fill-current" />
                        ))}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="journal" className="scroll-mt-28 bg-secondary/40 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title={
                <>
                  Protégez vos cheveux <br /> de l’eau calcaire
                </>
              }
              subtitle="Les conseils pratiques de nos salons pour des cheveux plus forts et plus brillants."
            />
            <div className="no-scrollbar flex snap-x gap-5 overflow-x-auto pb-3">
              {journalStories.map((story) => (
                <article
                  key={story.title}
                  className="w-[82vw] max-w-[380px] shrink-0 snap-start sm:w-[380px]"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                    <img
                      src={story.image}
                      alt=""
                      loading="lazy"
                      className={cn(
                        "h-full w-full",
                        story.image === salonImage
                          ? "object-cover"
                          : "bg-secondary object-contain p-4",
                        "transition duration-500 hover:scale-105",
                      )}
                    />
                  </div>
                  <div className="pt-5">
                    <p className="text-[0.65rem] font-bold tracking-[0.16em] text-primary uppercase">
                      {story.category} <span className="mx-2 text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{story.readTime}</span>
                    </p>
                    <h3 className="mt-3 font-display text-3xl leading-tight font-semibold">
                      {story.title}
                    </h3>
                    <button
                      type="button"
                      className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-primary"
                      onClick={() => scrollToSection("faq")}
                    >
                      Lire l’essentiel <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-28 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <SectionHeading
              title={
                <>
                  Les questions de nos <br /> salons partenaires
                </>
              }
              subtitle="Quelques conseils pour choisir et utiliser votre rituel en toute confiance."
            />
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="border-border/80"
                >
                  <AccordionTrigger className="py-6 font-display text-xl font-semibold hover:text-primary hover:no-underline sm:text-2xl">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-3xl pb-6 text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="social" className="scroll-mt-28 pb-16 sm:pb-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Suivez-nous"
              subtitle="Inspirations de salon, nouveaux rituels et beaux cheveux avec Hair By Soda."
            />
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                {
                  image: productImageUrl,
                  className: "bg-secondary",
                  alt: "Hair By Soda Shampoing Botanic",
                },
                {
                  image: heroImage,
                  className: "bg-peach",
                  alt: "Shampoing botanique Hair By Soda",
                },
                {
                  image: editorialImage,
                  className: "bg-butter",
                  alt: "Beurre capillaire fouetté Hair By Soda",
                },
                {
                  image: products[0]?.image,
                  className: "bg-mint",
                  alt: "Hair By Soda Macérat Huileux",
                },
              ].map((tile) => (
                <div
                  key={tile.alt}
                  className={cn("aspect-square overflow-hidden rounded-2xl", tile.className)}
                >
                  <img
                    src={tile.image}
                    alt={tile.alt}
                    loading="lazy"
                    className="h-full w-full object-contain p-4 mix-blend-multiply transition duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild variant="outline" className="rounded-full">
                <a href="https://www.instagram.com/soda_hair_99" target="_blank" rel="noreferrer">
                  <Instagram /> Suivre sur Instagram
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <a href="https://www.tiktok.com/@soda_hair" target="_blank" rel="noreferrer">
                  <Music2 /> Suivre sur TikTok
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section
          className="relative z-10 mx-auto -mb-24 max-w-6xl px-4 sm:px-6"
          aria-label="Composez votre rituel"
        >
          <div className="overflow-hidden rounded-3xl bg-lilac shadow-xl">
            <div className="grid md:grid-cols-[1.2fr_0.8fr]">
              <div className="p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  Vos cheveux, votre rituel
                </p>
                <h2 className="mt-4 max-w-xl font-display text-4xl leading-[0.95] font-semibold text-foreground sm:text-5xl">
                  30 jours pour des cheveux en pleine santé.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-foreground/70">
                  De petits gestes réguliers embellissent chaque jour de lavage.
                </p>
                <div className="mt-7 flex flex-col gap-4 rounded-2xl bg-background p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-bold">Vous ne savez pas par où commencer ?</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Choisissez selon le besoin qui compte le plus.
                    </p>
                  </div>
                  <Button
                    type="button"
                    className="shrink-0 rounded-full"
                    onClick={() => scrollToSection("concerns")}
                  >
                    Trouver mon rituel <ArrowRight />
                  </Button>
                </div>
              </div>
              <div className="relative min-h-[260px] md:min-h-full">
                <img
                  src={editorialImage}
                  alt="Hair By Soda Beurre Fouetté Capillaire"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full bg-blush object-contain p-8"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-plum pt-40 text-plum-foreground">
        <div className="mx-auto max-w-[1440px] px-6 pb-8 lg:px-10">
          <div className="grid gap-12 pb-14 md:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr]">
            <div>
              <a
                href="#top"
                className="inline-flex text-plum-foreground"
                aria-label="Retour en haut"
              >
                <BrandLogo />
              </a>
              <p className="mt-6 max-w-xs text-sm leading-7 text-plum-foreground/70">
                Des soins professionnels pour des cheveux visiblement sains et vos plus belles
                journées.
              </p>
              <ContactInfo />
              <PaymentMethods className="mt-6" onDark />
              <div className="mt-6 flex gap-2">
                {[
                  {
                    label: "Instagram",
                    href: "https://www.instagram.com/soda_hair_99",
                    icon: Instagram,
                  },
                  { label: "TikTok", href: "https://www.tiktok.com/@soda_hair", icon: Music2 },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-plum-foreground/20 transition hover:bg-plum-foreground hover:text-plum"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase">Boutique</h3>
              <ul className="mt-5 space-y-3 text-sm text-plum-foreground/70">
                <li>
                  <a className="hover:text-plum-foreground" href="#bestsellers">
                    Best-sellers
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#new-arrivals">
                    Nouveautés
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#concerns">
                    Besoins capillaires
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#favourites">
                    Les préférés
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase">Découvrir</h3>
              <ul className="mt-5 space-y-3 text-sm text-plum-foreground/70">
                <li>
                  <a className="hover:text-plum-foreground" href="#about">
                    Notre histoire
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#journal">
                    Journal capillaire
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#social">
                    Communauté
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#faq">
                    Salons partenaires
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase">Aide</h3>
              <ul className="mt-5 space-y-3 text-sm text-plum-foreground/70">
                <li>
                  <a className="hover:text-plum-foreground" href="#faq">
                    Questions fréquentes
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#faq">
                    Livraison et retours
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#faq">
                    Conseils produits
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#contact">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-plum-foreground/15 pt-6 text-xs text-plum-foreground/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Hair By Soda. Tous droits réservés.</p>
            <p>Des soins attentionnés. De beaux cheveux.</p>
          </div>
        </div>
      </footer>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[88%] p-0 sm:max-w-sm">
          <SheetHeader className="border-b border-border p-6 text-left">
            <SheetTitle className="text-primary">
              <BrandLogo />
            </SheetTitle>
            <SheetDescription>Des soins professionnels pour chaque routine.</SheetDescription>
          </SheetHeader>
          <nav className="flex flex-col p-6" aria-label="Navigation mobile">
            {[
              { label: "Voir les best-sellers", href: "#bestsellers" },
              { label: "Nouveautés", href: "#new-arrivals" },
              { label: "Choisir selon vos besoins", href: "#concerns" },
              { label: "Notre histoire", href: "#about" },
              { label: "Journal capillaire", href: "#journal" },
              { label: "Questions fréquentes", href: "#faq" },
            ].map((item) => (
              <SheetClose asChild key={item.href}>
                <a
                  href={item.href}
                  className="flex items-center justify-between border-b border-border/70 py-5 font-display text-2xl font-semibold"
                >
                  {item.label} <ArrowUpRight className="h-5 w-5 text-primary" />
                </a>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-2xl rounded-2xl p-6 sm:p-8">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl text-primary">
              Trouvez votre rituel
            </DialogTitle>
            <DialogDescription>Recherchez par produit, besoin ou bienfait.</DialogDescription>
          </DialogHeader>
          <div className="relative mt-2">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoFocus
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Essayez « hydratation », « boucles » ou « Macérat Huileux »"
              className="h-12 rounded-full pl-10"
              aria-label="Rechercher dans le catalogue"
            />
          </div>
          <div className="max-h-[50vh] overflow-y-auto">
            {searchResults.length > 0 ? (
              <div className="divide-y divide-border">
                {searchResults.map((product) => (
                  <button
                    type="button"
                    key={product.id}
                    className="flex w-full cursor-pointer items-center gap-4 py-4 text-left hover:bg-secondary/50"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuickView(product);
                      setSearchQuery("");
                    }}
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-20 w-16 rounded-lg bg-secondary object-contain mix-blend-multiply"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.65rem] font-bold tracking-[0.14em] text-primary uppercase">
                        {product.category}
                      </span>
                      <span className="mt-1 block font-display text-xl font-semibold">
                        {product.name}
                      </span>
                    </span>
                    <span className="text-sm font-bold">{formatPrice(product.price)}</span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-sm text-muted-foreground">
                Aucun résultat. Essayez un autre besoin.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={quickView !== null}
        onOpenChange={(open) => {
          if (!open) setQuickView(null);
        }}
      >
        <DialogContent className="max-w-3xl overflow-hidden rounded-2xl p-0">
          {quickView ? (
            <div className="grid max-h-[88vh] overflow-y-auto md:grid-cols-2">
              <div className="bg-secondary/60 p-6">
                <img
                  src={quickView.image}
                  alt={quickView.name}
                  className="h-full max-h-[420px] w-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="p-7 sm:p-9">
                <DialogHeader>
                  <p className="text-[0.65rem] font-bold tracking-[0.16em] text-primary uppercase">
                    {quickView.category}
                  </p>
                  <DialogTitle className="font-display text-4xl leading-tight text-foreground">
                    {quickView.name}
                  </DialogTitle>
                  <DialogDescription className="pt-2 leading-6">
                    {quickView.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-5 flex items-center gap-2 text-sm">
                  <Star className="h-4 w-4 fill-star text-star" />
                  <span className="font-semibold">{quickView.rating.toLocaleString("fr-FR")}</span>
                  <span className="text-muted-foreground">sur {quickView.reviews} avis</span>
                </div>
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-2xl font-bold">{formatPrice(quickView.price)}</span>
                  <span className="text-sm text-muted-foreground">{quickView.size}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" /> Soin quotidien inspiré des
                    professionnels
                  </li>
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" /> Adapté à votre routine
                    capillaire
                  </li>
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" /> Livraison offerte dès{" "}
                    {formatPrice(FREE_SHIPPING_FROM)}
                  </li>
                </ul>
                <Button
                  type="button"
                  size="lg"
                  className="mt-8 w-full rounded-full"
                  onClick={() => {
                    const product = quickView;
                    setQuickView(null);
                    addProduct(product);
                  }}
                >
                  Ajouter au panier <ShoppingBag />
                </Button>
                <Button asChild variant="outline" className="mt-3 w-full rounded-full">
                  <Link to="/products/$productId" params={{ productId: quickView.id }}>
                    Voir la fiche produit
                  </Link>
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
          <SheetHeader className="border-b border-border p-6 text-left">
            <SheetTitle className="font-display text-3xl text-primary">
              Votre panier ({cartCount})
            </SheetTitle>
            <SheetDescription>Tous vos soins sélectionnés, au même endroit.</SheetDescription>
          </SheetHeader>
          {cartLines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary">
                <ShoppingBag className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-3xl font-semibold">Votre panier vous attend</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                Parcourez notre collection et trouvez le rituel que vos cheveux attendent.
              </p>
              <SheetClose asChild>
                <Button className="mt-6 rounded-full">Voir les best-sellers</Button>
              </SheetClose>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-6">
                  {cartLines.map((line) => (
                    <div key={line.productId} className="flex gap-4">
                      <img
                        src={line.product.image}
                        alt=""
                        className="h-28 w-24 rounded-xl bg-secondary object-contain mix-blend-multiply"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.6rem] font-bold tracking-[0.14em] text-primary uppercase">
                          {line.product.category}
                        </p>
                        <h3 className="mt-1 font-display text-xl leading-tight font-semibold">
                          {line.product.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">{line.product.size}</p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center rounded-full border border-border">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              className="rounded-full"
                              onClick={() =>
                                setCart((lines) =>
                                  setCartLineQuantity(lines, line.productId, line.quantity - 1),
                                )
                              }
                              aria-label={`Diminuer la quantité de ${line.product.name}`}
                            >
                              <Minus />
                            </Button>
                            <span className="w-5 text-center text-sm font-semibold">
                              {line.quantity}
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              className="rounded-full"
                              onClick={() =>
                                setCart((lines) =>
                                  setCartLineQuantity(lines, line.productId, line.quantity + 1),
                                )
                              }
                              aria-label={`Augmenter la quantité de ${line.product.name}`}
                            >
                              <Plus />
                            </Button>
                          </div>
                          <span className="text-sm font-bold">
                            {formatPrice(line.product.price * line.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-border bg-background p-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {subtotal >= FREE_SHIPPING_FROM
                    ? "Votre commande bénéficie de la livraison offerte."
                    : `Plus que ${formatPrice(FREE_SHIPPING_FROM - subtotal)} pour la livraison offerte.`}
                </p>
                <Button
                  type="button"
                  size="lg"
                  className="mt-5 w-full rounded-full"
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                >
                  Commander <ArrowRight />
                </Button>
                <p className="mt-3 text-center text-[0.68rem] text-muted-foreground">
                  Aperçu de la boutique : le paiement en ligne n’est pas activé.
                </p>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl text-primary">
              Votre rituel est prêt
            </DialogTitle>
            <DialogDescription className="pt-2 leading-6">
              Cette boutique en aperçu n’accepte pas encore les paiements. Vos articles ({cartCount}
              ) restent dans le panier pendant cette visite.
            </DialogDescription>
          </DialogHeader>
          <PaymentMethods />
          <div className="rounded-xl bg-secondary p-4 text-sm">
            <div className="flex justify-between">
              <span>Sous-total du panier</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
          </div>
          <Button type="button" className="rounded-full" onClick={() => setCheckoutOpen(false)}>
            Continuer mes achats
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Heart,
  Instagram,
  Menu,
  Minus,
  Plus,
  Quote,
  Search,
  ShoppingBag,
  Star,
  Youtube,
} from "lucide-react";

import heroImage from "@/assets/botanic-shampoo.png.asset.json";
import spotlightImage from "@/assets/hydrating-spray.png.asset.json";
import salonImage from "@/assets/salon.webp.asset.json";
import editorialImage from "@/assets/whipped-hair-butter.png.asset.json";
import curlsImage from "@/assets/concern-curls.webp.asset.json";
import frizzImage from "@/assets/concern-frizz.webp.asset.json";
import damageImage from "@/assets/concern-damage.webp.asset.json";
import colorImage from "@/assets/concern-color.webp.asset.json";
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
import { BrandLogo } from "@/components/site/brand-logo";
import { useShop } from "@/components/site/shop-context";
import { addCartLine, getCartCount, getCartSubtotal, setCartLineQuantity } from "@/lib/cart";
import { formatPrice, productImageUrl, products, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const concerns = [
  {
    name: "Curls",
    title: "Curls & coils",
    description: "Definition, moisture and soft hold.",
    image: curlsImage.url,
  },
  {
    name: "Frizz",
    title: "Frizz & flyaways",
    description: "Smoothness without the weight.",
    image: frizzImage.url,
  },
  {
    name: "Damage",
    title: "Dry & damaged",
    description: "Care for stronger-looking lengths.",
    image: damageImage.url,
  },
  {
    name: "Color care",
    title: "Color-treated",
    description: "Luminous color, lasting shine.",
    image: colorImage.url,
  },
];

const testimonials = [
  {
    quote:
      "The Shampoing Botanic range has become my go-to for clients who want softness without losing movement. The finish is beautiful every time.",
    name: "Maya Rodriguez",
    role: "Colorist · Studio M",
    initials: "MR",
  },
  {
    quote:
      "Macérat Huileux leaves the scalp feeling fresh and the lengths surprisingly soft. It has earned a permanent place at my backwash.",
    name: "Aisha Bennett",
    role: "Salon owner · The Curl Room",
    initials: "AB",
  },
  {
    quote:
      "The Spray Hydratant mist makes detangling effortless. My clients notice the difference before they even leave the chair.",
    name: "Elena Rossi",
    role: "Stylist · Atelier Hair",
    initials: "ER",
  },
];

const journalStories = [
  {
    title: "Hard water and your hair: what is really happening?",
    category: "Hair health",
    readTime: "5 min read",
    image: editorialImage.url,
  },
  {
    title: "The stylist’s guide to a better wash day",
    category: "Rituals",
    readTime: "4 min read",
    image: salonImage.url,
  },
  {
    title: "How to build a routine that your hair will love",
    category: "Expert advice",
    readTime: "6 min read",
    image: spotlightImage.url,
  },
];

const faqs = [
  {
    question: "Which Hair By Soda range is right for my hair?",
    answer:
      "Start with your main concern rather than your hair type. Choose Shampoing Botanic for cleansing, Spray Hydratant for a moisture ritual, Macérat Huileux for scalp care, or Beurre Fouetté Capillaire for curls and coils. You can combine ranges to suit your scalp and lengths separately.",
  },
  {
    question: "Can I use these products on color-treated hair?",
    answer:
      "Check the directions on each product and consult your stylist before adding a new product to a color-care routine.",
  },
  {
    question: "How often should I wash my hair?",
    answer:
      "There is no single rule. Wash when your scalp feels oily or product builds up, and adjust the frequency to your texture and lifestyle. Focus shampoo on the scalp and conditioner through the mid-lengths and ends.",
  },
  {
    question: "Are the formulas suitable for curls and coils?",
    answer:
      "Yes. Beurre Fouetté Capillaire is made for curls and coils, and Shampoing Botanic is a gentle moisture-focused cleanse. Use your preferred curl technique after washing for definition.",
  },
  {
    question: "Do you offer products for salon professionals?",
    answer:
      "Our professional collection is designed with backwash and styling routines in mind. Contact the salon team for current professional sizes, education and stocking information.",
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
          aria-label={`${wishlisted ? "Remove" : "Add"} ${product.name} ${wishlisted ? "from" : "to"} favorites`}
          aria-pressed={wishlisted}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-primary text-primary")} />
        </button>
        <Link
          to="/products/$productId"
          params={{ productId: product.id }}
          className="h-full w-full cursor-pointer"
          aria-label={`View ${product.name}`}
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
          aria-label={`Add ${product.name} to bag`}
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
            {product.rating} <span>({product.reviews})</span>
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
            aria-label="Scroll products left"
          >
            <ChevronLeft />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={() => scroll(1)}
            aria-label="Scroll products right"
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
  const [activeConcern, setActiveConcern] = useState("All hair");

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
    activeConcern === "All hair"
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
        Complimentary shipping over $50 <span className="mx-2 opacity-50">•</span> 30-day happy hair
        guarantee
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
              aria-label="Open menu"
            >
              <Menu />
            </Button>
            <nav
              className="hidden items-center gap-7 text-xs font-semibold lg:flex"
              aria-label="Main navigation"
            >
              <a className="transition hover:text-primary" href="#bestsellers">
                Shop
              </a>
              <a className="transition hover:text-primary" href="#concerns">
                Hair concern
              </a>
              <a className="transition hover:text-primary" href="#about">
                Our story
              </a>
              <a className="transition hover:text-primary" href="#journal">
                Journal
              </a>
            </nav>
          </div>
          <Link to="/" aria-label="Hair By Soda home" className="text-primary">
            <BrandLogo />
          </Link>
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
            >
              <Search />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="relative rounded-full"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag with ${cartCount} items`}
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
          aria-label="Featured collection"
        >
          <div className="relative isolate min-h-[560px] overflow-hidden rounded-[1.75rem] bg-secondary sm:min-h-[620px] lg:min-h-[650px]">
            <img
              src={heroImage.url}
              alt="Hair By Soda Shampoing Botanic"
              width={414}
              height={1262}
              className="absolute top-7 left-[8%] h-[32%] w-[36%] object-contain md:top-[9%] md:left-[8%] md:h-[82%] md:w-[32%]"
              fetchPriority="high"
            />
            <img
              src={products[0]?.image}
              alt="Hair By Soda Macérat Huileux"
              width={392}
              height={1271}
              className="absolute top-16 left-[47%] h-[27%] w-[24%] object-contain md:top-[24%] md:left-[32%] md:h-[60%] md:w-[16%]"
            />
            <div className="relative z-10 flex min-h-[560px] items-end p-7 sm:min-h-[620px] sm:p-12 md:items-center md:justify-end lg:min-h-[650px] lg:p-20">
              <div className="max-w-xl text-foreground md:max-w-lg md:text-foreground">
                <p className="mb-4 text-xs font-bold tracking-[0.28em] uppercase md:text-primary">
                  Salon-grade care, made personal
                </p>
                <h1 className="font-display text-5xl leading-[0.88] font-medium tracking-[-0.035em] sm:text-6xl lg:text-7xl">
                  Beauty makes
                  <br />
                  the world
                  <br />
                  <span className="italic">perfect.</span>
                </h1>
                <p className="mt-6 max-w-md text-sm leading-6 opacity-90 sm:text-base">
                  Thoughtful haircare rituals for a healthier scalp, softer lengths and your best
                  hair days yet.
                </p>
                <Button
                  type="button"
                  size="lg"
                  className="mt-7 rounded-full px-7"
                  onClick={() => scrollToSection("bestsellers")}
                >
                  Shop bestsellers <ArrowRight />
                </Button>
              </div>
            </div>
            <div className="absolute bottom-5 left-5 hidden rounded-full bg-background/85 px-4 py-2 text-[0.65rem] font-bold tracking-[0.16em] text-primary uppercase backdrop-blur sm:block">
              Professional hair rituals
            </div>
          </div>
        </section>

        <section
          className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-6 py-10 text-center sm:grid-cols-3 sm:py-12"
          aria-label="Our promises"
        >
          {[
            "Salon-inspired formulas",
            "Thoughtfully selected ingredients",
            "Made for every hair ritual",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground"
            >
              <Check className="h-4 w-4 text-primary" /> {item}
            </div>
          ))}
        </section>

        <section id="bestsellers" className="scroll-mt-28 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Bestsellers"
              subtitle="The tried-and-loved rituals our community comes back to, wash after wash."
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

        <section className="bg-secondary/45 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title={
                <>
                  Real salon
                  <br />
                  transformations
                </>
              }
              subtitle="Healthy-looking hair, visible shine and routines that work beyond the salon chair."
            />
            <div className="no-scrollbar flex snap-x gap-5 overflow-x-auto pb-3">
              {[
                { image: salonImage.url, title: "Sleek & glossy", product: products[1] },
                { image: colorImage.url, title: "Color revived", product: products[2] },
                { image: frizzImage.url, title: "Frizz softened", product: products[4] },
                { image: curlsImage.url, title: "Curls defined", product: products[4] },
              ].map((story) =>
                story.product ? (
                  <article
                    key={story.title}
                    className="w-[75vw] max-w-[290px] shrink-0 snap-start overflow-hidden rounded-2xl bg-card shadow-sm sm:w-[290px]"
                  >
                    <div className="relative aspect-[3/3.7] overflow-hidden">
                      <img
                        src={story.image}
                        alt={`${story.title} salon result`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.12em] text-primary uppercase">
                        {story.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-4">
                      <img
                        src={story.product.image}
                        alt=""
                        loading="lazy"
                        className="h-16 w-14 rounded-lg bg-secondary object-contain mix-blend-multiply"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold">{story.product.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatPrice(story.product.price)}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        className="h-9 w-9 shrink-0 rounded-full"
                        onClick={() => addProduct(story.product as Product)}
                        aria-label={`Add ${story.product.name} to bag`}
                      >
                        <Plus />
                      </Button>
                    </div>
                  </article>
                ) : null,
              )}
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10"
          aria-label="Featured product rituals"
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <article className="relative min-h-[360px] overflow-hidden rounded-3xl bg-peach p-7 md:row-span-2 lg:col-span-2">
              <div className="relative z-10 max-w-[13rem]">
                <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  Macérat Huileux
                </p>
                <h3 className="mt-3 font-display text-4xl leading-none font-semibold">
                  A fresh start for your scalp.
                </h3>
                <p className="mt-4 text-sm leading-6 text-foreground/70">
                  A botanical oil ritual for your scalp and lengths.
                </p>
                <Button asChild className="mt-6 rounded-full" size="sm">
                  <a href="#new-arrivals">Shop scalp care</a>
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
                  Hydrate
                </p>
                <h3 className="mt-2 font-display text-3xl leading-none font-semibold">
                  Drink up, dry hair.
                </h3>
                <a
                  href="#concerns"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary"
                >
                  Discover hydration <ArrowUpRight className="h-3.5 w-3.5" />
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
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Smooth</p>
                <h3 className="mt-2 font-display text-3xl leading-none font-semibold">
                  Less frizz. More flow.
                </h3>
                <a
                  href="#favourites"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary"
                >
                  Shop smoothing <ArrowUpRight className="h-3.5 w-3.5" />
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
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Repair</p>
                <h3 className="mt-2 font-display text-3xl leading-none font-semibold">
                  Your lengths, lovingly restored.
                </h3>
                <a
                  href="#favourites"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary"
                >
                  Build your repair ritual <ArrowUpRight className="h-3.5 w-3.5" />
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
              title="New arrivals"
              subtitle="Fresh additions for your shelf, your shower and your next great hair day."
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
              title="In the spotlight"
              subtitle="Meet the people, products and little moments that make a hair ritual feel special."
            />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="relative min-h-[540px] overflow-hidden rounded-3xl md:row-span-2">
                <img
                  src={spotlightImage.url}
                  alt="Hair By Soda Spray Hydratant"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full bg-blush object-contain p-10"
                />
                <div className="absolute inset-0 bg-linear-to-t from-foreground/75 via-transparent to-transparent" />
                <div className="absolute right-0 bottom-0 left-0 p-7 text-primary-foreground sm:p-9">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase">
                    The confidence edit
                  </p>
                  <h3 className="mt-3 max-w-md font-display text-4xl leading-none font-medium sm:text-5xl">
                    Good hair days look good on everyone.
                  </h3>
                  <Button asChild variant="secondary" className="mt-6 rounded-full">
                    <a href="#journal">
                      Read our story <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>
              <article className="relative min-h-[280px] overflow-hidden rounded-3xl bg-peach p-7">
                <div className="relative z-10 max-w-[12rem]">
                  <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                    Sublime repair
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-none font-semibold">
                    Softness you can feel.
                  </h3>
                  <Button asChild size="sm" className="mt-5 rounded-full">
                    <a href="#bestsellers">Shop now</a>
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
                  src={salonImage.url}
                  alt="Long glossy dark hair after a salon treatment"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-r from-foreground/70 to-transparent" />
                <div className="relative z-10 flex h-full max-w-[14rem] flex-col justify-end p-7 text-primary-foreground">
                  <p className="text-xs font-bold tracking-[0.18em] uppercase">Hydration ritual</p>
                  <h3 className="mt-3 font-display text-3xl leading-none font-medium">
                    Moisture, from root to tip.
                  </h3>
                  <Button asChild size="sm" variant="secondary" className="mt-5 w-fit rounded-full">
                    <a href="#concerns">Explore care</a>
                  </Button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="concerns" className="scroll-mt-28 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Shop by hair concern"
              subtitle="Your hair is unique. Start with what it needs today and build a ritual around it."
            />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {concerns.map((concern) => (
                <button
                  type="button"
                  key={concern.name}
                  className="group cursor-pointer text-left"
                  onClick={() => chooseConcern(concern.name)}
                  aria-label={`Shop products for ${concern.title}`}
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
                onClick={() => chooseConcern("All hair")}
              >
                Shop all haircare <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        <section id="favourites" className="scroll-mt-28 bg-secondary/40 py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title="Customer favourites"
              subtitle={
                activeConcern === "All hair"
                  ? "The most-loved formulas, chosen by our community for their everyday rituals."
                  : `Recommended rituals for ${activeConcern.toLowerCase()}, selected from our professional collection.`
              }
            />
            {activeConcern !== "All hair" ? (
              <div className="mb-6 flex justify-center">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => setActiveConcern("All hair")}
                >
                  {activeConcern}{" "}
                  <span className="ml-1" aria-hidden="true">
                    ×
                  </span>
                  <span className="sr-only">Clear hair concern filter</span>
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
                No products match this concern yet.
              </p>
            )}
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              title={
                <>
                  What salon
                  <br />
                  professionals say
                </>
              }
              subtitle="Real routines, honest feedback and beautiful results from behind the chair."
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
                      <span className="mt-1 flex gap-0.5 text-star" aria-label="5 out of 5 stars">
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
                  Stay ahead of hard
                  <br />
                  water damage
                </>
              }
              subtitle="Practical notes from our salon community for stronger, shinier, happier hair."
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
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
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
                      Read the essentials <ArrowRight className="h-4 w-4" />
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
                  Questions from salon
                  <br />
                  partners
                </>
              }
              subtitle="A little expert guidance to help you choose and use your ritual with confidence."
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
              title="Follow our socials"
              subtitle="Salon inspiration, new rituals and good hair days with Hair By Soda."
            />
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                {
                  image: productImageUrl,
                  className: "bg-secondary",
                  alt: "Hair By Soda Shampoing Botanic",
                },
                {
                  image: heroImage.url,
                  className: "bg-peach",
                  alt: "Hair By Soda botanical shampoo",
                },
                {
                  image: editorialImage.url,
                  className: "bg-butter",
                  alt: "Hair By Soda whipped hair butter",
                },
                { image: salonImage.url, className: "bg-mint", alt: "Glossy salon hair result" },
              ].map((tile) => (
                <div
                  key={tile.alt}
                  className={cn("aspect-square overflow-hidden rounded-2xl", tile.className)}
                >
                  <img
                    src={tile.image}
                    alt={tile.alt}
                    loading="lazy"
                    className="h-full w-full object-cover mix-blend-multiply transition duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button asChild variant="outline" className="rounded-full">
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                  <Instagram /> Follow on Instagram
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section
          className="relative z-10 mx-auto -mb-24 max-w-6xl px-4 sm:px-6"
          aria-label="Build your hair ritual"
        >
          <div className="overflow-hidden rounded-3xl bg-lilac shadow-xl">
            <div className="grid md:grid-cols-[1.2fr_0.8fr]">
              <div className="p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  Your hair, your ritual
                </p>
                <h2 className="mt-4 max-w-xl font-display text-4xl leading-[0.95] font-semibold text-foreground sm:text-5xl">
                  Start your 30-day healthy hair journey.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-foreground/70">
                  Small, consistent rituals can make every wash day feel a little more beautiful.
                </p>
                <div className="mt-7 flex flex-col gap-4 rounded-2xl bg-background p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-bold">Not sure where to start?</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Shop by the concern that matters most to you.
                    </p>
                  </div>
                  <Button
                    type="button"
                    className="shrink-0 rounded-full"
                    onClick={() => scrollToSection("concerns")}
                  >
                    Find my ritual <ArrowRight />
                  </Button>
                </div>
              </div>
              <div className="relative min-h-[260px] md:min-h-full">
                <img
                  src={editorialImage.url}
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
              <a href="#top" className="inline-flex text-plum-foreground" aria-label="Back to top">
                <BrandLogo />
              </a>
              <p className="mt-6 max-w-xs text-sm leading-7 text-plum-foreground/70">
                Professional haircare for healthy-looking hair, confident rituals and your very best
                hair days.
              </p>
              <div className="mt-6 flex gap-2">
                {[
                  { label: "Instagram", href: "https://www.instagram.com/", icon: Instagram },
                  { label: "Facebook", href: "https://www.facebook.com/", icon: Facebook },
                  { label: "YouTube", href: "https://www.youtube.com/", icon: Youtube },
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
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase">Shop</h3>
              <ul className="mt-5 space-y-3 text-sm text-plum-foreground/70">
                <li>
                  <a className="hover:text-plum-foreground" href="#bestsellers">
                    Bestsellers
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#new-arrivals">
                    New arrivals
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#concerns">
                    Hair concerns
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#favourites">
                    Customer favourites
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase">Discover</h3>
              <ul className="mt-5 space-y-3 text-sm text-plum-foreground/70">
                <li>
                  <a className="hover:text-plum-foreground" href="#about">
                    Our story
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#journal">
                    Hair journal
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#social">
                    Community
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#faq">
                    Salon partners
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-[0.18em] uppercase">Help</h3>
              <ul className="mt-5 space-y-3 text-sm text-plum-foreground/70">
                <li>
                  <a className="hover:text-plum-foreground" href="#faq">
                    FAQs
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#faq">
                    Shipping & returns
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#faq">
                    Product guidance
                  </a>
                </li>
                <li>
                  <a className="hover:text-plum-foreground" href="#top">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-plum-foreground/15 pt-6 text-xs text-plum-foreground/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Hair By Soda. All rights reserved.</p>
            <p>Thoughtful care. Beautiful hair.</p>
          </div>
        </div>
      </footer>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[88%] p-0 sm:max-w-sm">
          <SheetHeader className="border-b border-border p-6 text-left">
            <SheetTitle className="text-primary">
              <BrandLogo />
            </SheetTitle>
            <SheetDescription>Professional care for every hair ritual.</SheetDescription>
          </SheetHeader>
          <nav className="flex flex-col p-6" aria-label="Mobile navigation">
            {[
              { label: "Shop bestsellers", href: "#bestsellers" },
              { label: "New arrivals", href: "#new-arrivals" },
              { label: "Shop by hair concern", href: "#concerns" },
              { label: "Our story", href: "#about" },
              { label: "Hair journal", href: "#journal" },
              { label: "FAQs", href: "#faq" },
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
              Find your hair ritual
            </DialogTitle>
            <DialogDescription>Search by product, concern or benefit.</DialogDescription>
          </DialogHeader>
          <div className="relative mt-2">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoFocus
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Try ‘hydration’, ‘curls’ or ‘Macérat Huileux’"
              className="h-12 rounded-full pl-10"
              aria-label="Search the product catalog"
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
                No rituals found. Try a different hair concern.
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
                  <span className="font-semibold">{quickView.rating}</span>
                  <span className="text-muted-foreground">from {quickView.reviews} reviews</span>
                </div>
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-2xl font-bold">{formatPrice(quickView.price)}</span>
                  <span className="text-sm text-muted-foreground">{quickView.size}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" /> Professional-inspired daily
                    care
                  </li>
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" /> Suitable for your chosen
                    hair ritual
                  </li>
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" /> Complimentary shipping over
                    $50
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
                  Add to bag <ShoppingBag />
                </Button>
                <Button asChild variant="outline" className="mt-3 w-full rounded-full">
                  <Link to="/products/$productId" params={{ productId: quickView.id }}>
                    View full product details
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
              Your bag ({cartCount})
            </SheetTitle>
            <SheetDescription>Your selected hair rituals, all in one place.</SheetDescription>
          </SheetHeader>
          {cartLines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary">
                <ShoppingBag className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-3xl font-semibold">Your bag is waiting</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                Explore our professional collection and find the ritual your hair has been asking
                for.
              </p>
              <SheetClose asChild>
                <Button className="mt-6 rounded-full">Explore bestsellers</Button>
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
                              aria-label={`Decrease ${line.product.name} quantity`}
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
                              aria-label={`Increase ${line.product.name} quantity`}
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
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {subtotal >= 50
                    ? "Your order qualifies for complimentary shipping."
                    : `Add ${formatPrice(50 - subtotal)} more for complimentary shipping.`}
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
                  Checkout <ArrowRight />
                </Button>
                <p className="mt-3 text-center text-[0.68rem] text-muted-foreground">
                  Storefront preview — online payment is not connected.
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
              Your ritual is ready
            </DialogTitle>
            <DialogDescription className="pt-2 leading-6">
              This storefront preview does not process payments yet. Your {cartCount}{" "}
              {cartCount === 1 ? "item" : "items"} will stay in the bag for this visit.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-xl bg-secondary p-4 text-sm">
            <div className="flex justify-between">
              <span>Bag subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
          </div>
          <Button type="button" className="rounded-full" onClick={() => setCheckoutOpen(false)}>
            Continue shopping
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

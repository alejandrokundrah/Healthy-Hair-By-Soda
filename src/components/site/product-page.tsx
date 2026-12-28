import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  Instagram,
  Minus,
  Music2,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { DropletArt, HerbArt, ShowerArt } from "@/components/site/ritual-icons";
import { BrandLogo } from "@/components/site/brand-logo";
import { ContactInfo } from "@/components/site/contact-info";
import { PaymentMethods } from "@/components/site/payment-methods";
import { SenegalFlag } from "@/components/site/senegal-flag";
import { useShop } from "@/components/site/shop-context";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { addCartLine, getCartCount, getCartSubtotal, setCartLineQuantity } from "@/lib/cart";
import { products, formatPrice, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

// Close-ups of the single packshot we have for each product.
const views = [
  { label: "Produit entier", zoom: "" },
  { label: "Étiquette", zoom: "scale-[1.8]" },
  { label: "Bouchon", zoom: "scale-[2] origin-top" },
  { label: "Base", zoom: "scale-[2] origin-bottom" },
];

const careSteps = [
  {
    title: "Nettoyer",
    Art: ShowerArt,
    text: "Appliquez le shampoing sur le cuir chevelu. Le Shampoing Botanic élimine les résidus du quotidien.",
  },
  {
    title: "Hydrater",
    Art: DropletArt,
    text: "Gardez vos longueurs souples avec le Spray Hydratant et le Beurre Fouetté Capillaire.",
  },
  {
    title: "Nourrir",
    Art: HerbArt,
    text: "Complétez votre routine avec le Macérat Huileux et le Miracle Oil.",
  },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/soda_hair_99", icon: Instagram },
  { label: "TikTok", href: "https://www.tiktok.com/@soda_hair", icon: Music2 },
];

function Heading({ children }: { children: string }) {
  return (
    <h2 className="mx-auto max-w-3xl text-center font-editorial text-4xl leading-[1.05] tracking-tight text-primary uppercase sm:text-6xl">
      {children}
    </h2>
  );
}

export function ProductPage({ product }: { product: Product }) {
  const { cart, setCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [bagOpen, setBagOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [view, setView] = useState(0);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [query, setQuery] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const favorite = wishlist.includes(product.id);
  const toggleWishlist = (id: string) =>
    setWishlist((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  const results = query.trim()
    ? products.filter((item) =>
        `${item.name} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : [];
  const scroll = (direction: number) =>
    scroller.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  const count = getCartCount(cart);
  const subtotal = getCartSubtotal(cart, products);
  const recommendations = products.filter((item) => item.id !== product.id);
  const add = () => {
    setCart((lines) => {
      let next = lines;
      for (let i = 0; i < quantity; i++) next = addCartLine(next, product.id);
      return next;
    });
  };
  const faqs = [
    {
      question: "Quel format est disponible ?",
      answer: `${product.name} est disponible en ${product.size}, le format indiqué sur l’emballage.`,
    },
    {
      question: "Comment utiliser ce produit ?",
      answer:
        "Suivez les indications de l’emballage. Le mode d’emploi complet sera ajouté après confirmation par Hair By Soda.",
    },
    {
      question: "Où trouver la liste des ingrédients ?",
      answer:
        "Consultez la liste sur l’emballage. La liste complète et vérifiée n’est pas encore disponible sur cet aperçu.",
    },
    {
      question: "Puis-je commander maintenant ?",
      answer:
        "Cette boutique est un aperçu. Vous pouvez découvrir les produits et remplir votre panier, mais le paiement et la commande ne sont pas encore activés.",
    },
    {
      question: "Les prix sont-ils définitifs ?",
      answer:
        "Les prix affichés en FCFA sont indicatifs. Hair By Soda confirmera les prix définitifs avant l’ouverture des commandes.",
    },
  ];
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      {bannerOpen && (
        <div className="relative rounded-b-xl bg-plum px-10 py-3 text-center text-xs font-medium text-plum-foreground">
          Des soins de salon, pensés pour vous
          <Link to="/" className="ml-4 inline-flex items-center gap-1 underline underline-offset-4">
            Voir la boutique <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            aria-label="Fermer l’annonce"
            onClick={() => setBannerOpen(false)}
            className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer p-1 opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      <header className="mx-auto grid max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-5 sm:px-6">
        <nav aria-label="Navigation principale" className="flex items-center text-sm">
          <Link to="/" className="rounded-full bg-primary px-4 py-2 text-primary-foreground">
            Accueil
          </Link>
          {[
            { label: "Boutique", hash: "bestsellers" },
            { label: "Journal", hash: "journal" },
            { label: "À propos", hash: "about" },
          ].map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="hidden border-r border-border px-4 text-muted-foreground last:border-0 hover:text-primary lg:block"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link to="/" aria-label="Accueil Hair By Soda" className="flex items-center gap-2">
          <BrandLogo />
          <SenegalFlag />
        </Link>
        <div className="flex items-center justify-end gap-2">
          <div className="relative hidden md:block">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Rechercher un produit"
              placeholder="Rechercher…"
              className="h-10 w-40 rounded-full bg-secondary/55 pr-3 pl-9 text-xs outline-none focus:ring-2 focus:ring-ring"
            />
            {query.trim() && (
              <div className="absolute top-12 right-0 z-30 w-64 rounded-2xl border border-border bg-background p-2 shadow-lg">
                {results.length === 0 && (
                  <p className="p-3 text-xs text-muted-foreground">Aucun résultat.</p>
                )}
                {results.map((item) => (
                  <Link
                    key={item.id}
                    to="/products/$productId"
                    params={{ productId: item.id }}
                    onClick={() => setQuery("")}
                    className="block rounded-xl p-3 text-sm hover:bg-secondary"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            aria-label={`Ouvrir le panier (${count} articles)`}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-secondary/55"
          >
            <ShoppingBag className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[0.6rem] text-primary-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1320px] gap-8 px-4 pt-6 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
          <div className="flex min-w-0 flex-col-reverse gap-3 self-start sm:flex-row sm:gap-6">
            <div className="flex items-center gap-3 sm:flex-col">
              <button
                type="button"
                aria-label="Vue précédente"
                onClick={() => setView((view + views.length - 1) % views.length)}
                className="hidden cursor-pointer p-2 sm:block"
              >
                <ChevronUp />
              </button>
              {views.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  aria-label={item.label}
                  aria-pressed={view === index}
                  onClick={() => setView(index)}
                  className={cn(
                    "aspect-square w-16 cursor-pointer overflow-hidden rounded-2xl border-2 bg-secondary sm:w-24",
                    view === index ? "border-primary" : "border-transparent",
                  )}
                >
                  <img
                    src={product.image}
                    alt=""
                    className={cn("h-full w-full object-contain p-1", item.zoom)}
                  />
                </button>
              ))}
              <button
                type="button"
                aria-label="Vue suivante"
                onClick={() => setView((view + 1) % views.length)}
                className="hidden cursor-pointer p-2 sm:block"
              >
                <ChevronDown />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={`Agrandir l’image de ${product.name}`}
              className="aspect-square min-w-0 flex-1 cursor-zoom-in overflow-hidden rounded-[1.75rem] bg-secondary"
            >
              <img
                src={product.image}
                alt={product.name}
                width={600}
                height={600}
                fetchPriority="high"
                className={cn(
                  "h-full w-full object-contain p-8 transition-transform duration-300",
                  views[view]?.zoom,
                )}
              />
            </button>
          </div>
          <div>
            <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-3 text-sm">
              <Link to="/" className="hover:text-primary">
                Accueil
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span>{product.category}</span>
              <ChevronRight className="h-3 w-3" />
              <strong>{product.name}</strong>
            </nav>
            <div className="mt-5 flex items-start justify-between gap-3">
              <h1 className="text-4xl font-medium text-primary sm:text-5xl">{product.name}</h1>
              <button
                type="button"
                aria-label="Ajouter aux favoris"
                aria-pressed={favorite}
                onClick={() => toggleWishlist(product.id)}
                className="shrink-0 cursor-pointer p-2 text-primary"
              >
                <Heart className={cn(favorite && "fill-primary")} />
              </button>
            </div>
            <p className="mt-7 text-lg">Prix</p>
            <p className="mt-1 text-2xl font-semibold">{formatPrice(product.price)}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              Prix indicatif. Les frais de livraison seront confirmés avant l’ouverture des
              commandes.
            </p>
            <p className="mt-6 text-lg">Format :</p>
            <span className="mt-3 inline-flex rounded-full bg-primary px-5 py-3 text-sm text-primary-foreground">
              {product.size}
            </span>
            <p className="mt-6 text-sm leading-6">{product.description}</p>
            <p className="mt-8 text-sm font-semibold">Quantité</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <div className="flex h-11 items-center overflow-hidden rounded-full border border-border">
                <button
                  type="button"
                  aria-label="Augmenter la quantité"
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-full cursor-pointer px-4"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <output
                  aria-label="Quantité choisie"
                  className="flex h-full w-14 items-center justify-center border-x border-border text-primary"
                >
                  {quantity}
                </output>
                <button
                  type="button"
                  aria-label="Diminuer la quantité"
                  disabled={quantity === 1}
                  onClick={() => setQuantity(quantity - 1)}
                  className="h-full cursor-pointer px-4 disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
              </div>
              <Button
                variant="outline"
                className="h-11 min-w-44 flex-1 rounded-full border-primary"
                onClick={() => {
                  add();
                  setBagOpen(true);
                }}
              >
                Ajouter au panier
              </Button>
            </div>
            <Button
              className="mt-4 h-12 w-full rounded-full"
              onClick={() => {
                add();
                setPreviewOpen(true);
              }}
            >
              Aperçu de la commande <ShoppingBag className="h-4 w-4" />
            </Button>
            <p className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1 text-base">
              <span>Soins inspirés des salons</span>
              <span aria-hidden="true">•</span>
              <span>Prix en FCFA</span>
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
          <Heading>Les préférés de nos clientes</Heading>
          <p className="mt-4 text-center text-muted-foreground">Le reste de votre rituel.</p>
          <div className="relative mt-10">
            <div ref={scroller} className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">
              {recommendations.map((item) => (
                <article
                  key={item.id}
                  className="w-[75vw] max-w-[300px] shrink-0 snap-start rounded-2xl bg-secondary/55 p-1 lg:w-[calc((100%-3rem)/4)] lg:max-w-none"
                >
                  <div className="relative rounded-xl bg-background">
                    {item.badge && (
                      <span className="absolute top-3 left-3 z-10 rounded-full bg-accent px-3 py-1 text-[0.65rem]">
                        {item.badge}
                      </span>
                    )}
                    <button
                      type="button"
                      aria-label={`Ajouter ${item.name} aux favoris`}
                      aria-pressed={wishlist.includes(item.id)}
                      onClick={() => toggleWishlist(item.id)}
                      className="absolute top-2 right-2 z-10 cursor-pointer p-2 text-primary"
                    >
                      <Heart
                        className={cn("h-4 w-4", wishlist.includes(item.id) && "fill-primary")}
                      />
                    </button>
                    <Link
                      to="/products/$productId"
                      params={{ productId: item.id }}
                      aria-label={`Voir ${item.name}`}
                      className="block aspect-[4/4.3] p-6"
                    >
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform hover:scale-105"
                      />
                    </Link>
                    <Button
                      size="icon"
                      aria-label={`Ajouter ${item.name} au panier`}
                      onClick={() => {
                        setCart((lines) => addCartLine(lines, item.id));
                        setBagOpen(true);
                      }}
                      className="absolute right-3 bottom-3 h-11 w-11 rounded-full"
                    >
                      <ShoppingBag />
                    </Button>
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                    <h3 className="mt-2 text-lg">{item.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{item.size}</p>
                    <p className="mt-3 text-xl">{formatPrice(item.price)}</p>
                  </div>
                </article>
              ))}
            </div>
            {[
              { direction: -1, label: "Produits précédents", Icon: ChevronLeft, side: "left-1" },
              { direction: 1, label: "Produits suivants", Icon: ChevronRight, side: "right-1" },
            ].map(({ direction, label, Icon, side }) => (
              <Button
                key={label}
                size="icon"
                aria-label={label}
                onClick={() => scroll(direction)}
                className={cn("absolute top-1/3 rounded-full shadow-md lg:hidden", side)}
              >
                <Icon />
              </Button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1320px] border-t border-border px-4 py-16 sm:px-6">
          <Heading>Un peu de soin, un beau rituel</Heading>
          <p className="mx-auto mt-5 max-w-xl text-center leading-7 text-muted-foreground">
            Trois gestes simples pour le cuir chevelu et les longueurs.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {careSteps.map((step) => (
              <article key={step.title} className="rounded-2xl bg-secondary/55 p-7">
                <step.Art className="h-20 w-20" />
                <h3 className="mt-8 font-editorial text-3xl">{step.title}</h3>
                <p className="mt-3 leading-7">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <Heading>Questions fréquentes</Heading>
          <p className="mt-5 text-center text-muted-foreground">
            L’essentiel à savoir sur le produit et la commande.
          </p>
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={String(i)}
                className="rounded-2xl border-0 bg-secondary/55 px-7"
              >
                <AccordionTrigger className="py-6 text-left text-base hover:no-underline [&>svg]:hidden [&[data-state=open]>span]:rotate-45">
                  {faq.question}
                  <span aria-hidden="true" className="ml-4 transition-transform">
                    <Plus className="h-5 w-5" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 leading-7 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="mx-auto max-w-[1440px] px-3 py-16">
          <Heading>Suivez-nous</Heading>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-6">
            {products.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to="/products/$productId"
                params={{ productId: item.id }}
                aria-label={`Découvrir ${item.name}`}
                className="aspect-square overflow-hidden rounded-[2rem] bg-secondary/55 p-6"
              >
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </Link>
            ))}
          </div>
          <div className="mt-9 flex justify-center">
            <a
              href="https://www.instagram.com/soda_hair_99"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 rounded-lg bg-plum px-6 py-4 text-sm font-semibold text-plum-foreground"
            >
              <Instagram /> @soda_hair_99 <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </section>
      </main>

      <div className="relative z-10 mx-auto -mb-24 max-w-[1216px] px-4">
        <section className="grid overflow-hidden rounded-3xl bg-lilac bg-[radial-gradient(var(--accent)_3px,transparent_3px)] bg-size-[20px_20px] md:grid-cols-[1.4fr_1fr]">
          <div className="self-center p-8 sm:p-14">
            <h2 className="font-editorial text-4xl leading-tight sm:text-5xl">
              De beaux cheveux, ça commence avec vous.
            </h2>
            <p className="mt-5 text-sm">Suivez nos rituels et nos nouveautés.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <Button key={social.label} asChild className="rounded-full">
                  <a href={social.href} target="_blank" rel="noreferrer">
                    <social.icon /> {social.label}
                  </a>
                </Button>
              ))}
            </div>
          </div>
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="h-80 w-full object-contain p-6 drop-shadow-xl"
          />
        </section>
      </div>

      <footer className="bg-plum px-4 pt-44 pb-10 text-plum-foreground">
        <div className="mx-auto max-w-[1216px]">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
            <div>
              <span className="inline-block rounded-2xl bg-background px-4 py-3">
                <BrandLogo />
              </span>
              <p className="mt-6 max-w-xs text-lg">Des soins attentionnés au quotidien.</p>
              <ContactInfo />
              <PaymentMethods className="mt-6" onDark />
            </div>
            <div>
              <h3 className="font-editorial text-2xl">Produits</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {products.map((item) => (
                  <li key={item.id}>
                    <Link
                      to="/products/$productId"
                      params={{ productId: item.id }}
                      className="hover:underline"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-editorial text-2xl">La maison</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {[
                  { label: "Notre histoire", hash: "about" },
                  { label: "Journal", hash: "journal" },
                  { label: "Questions fréquentes", hash: "faq" },
                ].map((item) => (
                  <li key={item.hash}>
                    <Link to="/" hash={item.hash} className="hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-plum-foreground/50 pt-8 text-xs">
            <p>© 2026 Hair By Soda. Tous droits réservés.</p>
            <div className="flex gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <Sheet open={bagOpen} onOpenChange={setBagOpen}>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle className="font-display text-3xl">Votre panier ({count})</SheetTitle>
            <SheetDescription>Vos soins sélectionnés pour cette visite.</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-6">
            {cart.length === 0 ? (
              <p className="py-8 text-muted-foreground">Votre panier est vide.</p>
            ) : (
              cart.map((line) => {
                const item = products.find((p) => p.id === line.productId);
                return item ? (
                  <div key={line.productId} className="flex gap-4 border-b border-border py-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={70}
                      height={100}
                      className="h-24 w-16 object-contain"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        to="/products/$productId"
                        params={{ productId: item.id }}
                        onClick={() => setBagOpen(false)}
                        className="font-display text-xl font-semibold"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {item.size} · {formatPrice(item.price)}
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label={`Diminuer la quantité de ${item.name}`}
                          onClick={() =>
                            setCart((lines) =>
                              setCartLineQuantity(lines, item.id, line.quantity - 1),
                            )
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span>{line.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label={`Augmenter la quantité de ${item.name}`}
                          onClick={() => setCart((lines) => addCartLine(lines, item.id))}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : null;
              })
            )}
          </div>
          <div className="border-t border-border p-6">
            <p className="flex justify-between font-semibold">
              <span>Sous-total</span>
              <span>{formatPrice(subtotal)}</span>
            </p>
            <Button
              disabled={count === 0}
              className="mt-5 w-full rounded-full"
              onClick={() => {
                setBagOpen(false);
                setPreviewOpen(true);
              }}
            >
              Aperçu de la commande <ArrowRight />
            </Button>
          </div>
        </SheetContent>
      </Sheet>
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-3xl">Votre rituel est prêt</DialogTitle>
            <DialogDescription>
              Cette boutique en aperçu n’accepte pas encore les paiements. Vos articles ({count})
              restent dans le panier pendant cette visite.
            </DialogDescription>
          </DialogHeader>
          <PaymentMethods />
          <p className="flex justify-between rounded-xl bg-secondary p-4">
            <span>Sous-total du panier</span>
            <strong>{formatPrice(subtotal)}</strong>
          </p>
          <Button onClick={() => setPreviewOpen(false)}>Continuer mes achats</Button>
        </DialogContent>
      </Dialog>
      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{product.name}</DialogTitle>
            <DialogDescription>Détail de l’emballage</DialogDescription>
          </DialogHeader>
          <img
            src={product.image}
            alt={`Emballage de ${product.name} agrandi`}
            width={600}
            height={800}
            className="max-h-[70vh] w-full object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

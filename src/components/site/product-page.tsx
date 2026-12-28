import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Bookmark, ChevronRight, Minus, Plus } from "lucide-react";
import { useShop } from "@/components/site/shop-context";
import { ProductCard, SiteFooter, SiteHeader } from "@/components/site/site-chrome";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { addCartLine } from "@/lib/cart";
import { products, formatPrice, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

// Close-ups of the single packshot we have for each product.
const views = [
  { label: "Produit entier", zoom: "" },
  { label: "Étiquette", zoom: "scale-[1.8]" },
  { label: "Bouchon", zoom: "scale-[2] origin-top" },
  { label: "Base", zoom: "scale-[2] origin-bottom" },
];

export function ProductPage({ product }: { product: Product }) {
  const { setCart, setBagOpen, wishlist, toggleWishlist } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [view, setView] = useState(0);
  const favorite = wishlist.includes(product.id);
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) =>
    scroller.current?.scrollBy({ left: direction * 276, behavior: "smooth" });
  const recommendations = products.filter((item) => item.id !== product.id);
  const add = () => {
    setCart((lines) => {
      let next = lines;
      for (let i = 0; i < quantity; i++) next = addCartLine(next, product.id);
      return next;
    });
  };
  const tabs = [
    { value: "description", label: "Description", paragraphs: product.details },
    {
      value: "utilisation",
      label: "Utilisation",
      paragraphs: [
        "Suivez les indications de l’emballage. Le mode d’emploi complet sera ajouté après confirmation par Hair By Soda.",
      ],
    },
    {
      value: "ingredients",
      label: "Ingrédients",
      paragraphs: [
        "Consultez la liste sur l’emballage. La liste complète et vérifiée n’est pas encore disponible sur ce site.",
      ],
    },
    {
      value: "commande",
      label: "Commande",
      paragraphs: [
        "Ajoutez vos produits au panier, choisissez un moyen de paiement et envoyez votre commande sur WhatsApp.",
        "Les prix en FCFA sont indicatifs. Hair By Soda confirme les prix définitifs et la livraison avec vous.",
      ],
    },
  ];
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main>
        <nav
          aria-label="Fil d’Ariane"
          className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4 pt-3 text-xs text-muted-foreground sm:px-8"
        >
          <Link to="/" className="hover:text-primary">
            Accueil
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/boutique" className="hover:text-primary">
            Boutique
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <section className="mx-auto grid max-w-[1200px] gap-10 px-4 pt-6 pb-16 sm:px-8 lg:grid-cols-2 lg:gap-14">
          <div className="animate-rise min-w-0 self-start">
            <div className="border border-border p-3">
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={`Agrandir l’image de ${product.name}`}
                className="block aspect-square w-full cursor-zoom-in overflow-hidden bg-secondary"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={600}
                  fetchPriority="high"
                  className={cn(
                    "h-full w-full object-contain p-8 drop-shadow-xl transition-transform duration-300",
                    views[view]?.zoom,
                  )}
                />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {views.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  aria-label={item.label}
                  aria-pressed={view === index}
                  onClick={() => setView(index)}
                  className={cn(
                    "aspect-square cursor-pointer overflow-hidden border bg-secondary",
                    view === index ? "border-primary" : "border-transparent",
                  )}
                >
                  <img
                    src={product.image}
                    alt=""
                    className={cn("h-full w-full object-contain p-2", item.zoom)}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="animate-rise min-w-0 [animation-delay:150ms]">
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-4xl leading-tight uppercase sm:text-5xl">
                {product.name}
              </h1>
              {product.badge && (
                <span className="shrink-0 bg-brand px-3 py-1 text-xs text-white">
                  {product.badge}
                </span>
              )}
            </div>
            <p className="mt-2 flex flex-wrap gap-x-3 text-muted-foreground">
              <span>{product.category}</span>
              <span aria-hidden="true" className="text-border">
                |
              </span>
              <span>Format : {product.size}</span>
            </p>
            <p className="mt-4 font-display text-4xl font-semibold">{formatPrice(product.price)}</p>
            <p className="mt-3 inline-block bg-secondary px-3 py-1.5 text-xs text-secondary-foreground">
              Prix indicatif, livraison confirmée à la commande
            </p>

            <p className="mt-5 leading-7">{product.description}</p>

            <p className="mt-7 text-sm text-muted-foreground">Quantité</p>
            <div className="mt-2 inline-flex h-11 items-center rounded-full bg-secondary">
              <button
                type="button"
                aria-label="Diminuer la quantité"
                disabled={quantity === 1}
                onClick={() => setQuantity(quantity - 1)}
                className="h-full cursor-pointer px-4 disabled:opacity-40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <output aria-label="Quantité choisie" className="w-10 text-center text-sm">
                {quantity}
              </output>
              <button
                type="button"
                aria-label="Augmenter la quantité"
                onClick={() => setQuantity(quantity + 1)}
                className="h-full cursor-pointer px-4"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              className="mt-6 h-12 w-full rounded-none"
              onClick={() => {
                add();
                setBagOpen(true);
              }}
            >
              Ajouter au panier
            </Button>
            <Button
              variant="outline"
              className="mt-2 h-12 w-full rounded-none border-primary bg-transparent"
              aria-pressed={favorite}
              onClick={() => toggleWishlist(product.id)}
            >
              Favori <Bookmark className={cn(favorite && "fill-primary")} />
            </Button>

            <Tabs defaultValue="description" className="mt-8">
              <TabsList className="grid h-auto w-full grid-cols-4 rounded-none border-b border-border bg-transparent p-0">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="rounded-none border-b-2 border-transparent px-1 py-3 text-xs data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none sm:text-sm"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {tabs.map((tab) => (
                <TabsContent
                  key={tab.value}
                  value={tab.value}
                  className="space-y-4 pt-2 text-sm leading-6 text-muted-foreground"
                >
                  {tab.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        <section data-reveal className="border-t border-border">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-3xl sm:text-4xl">Vous aimerez aussi</h2>
              <div className="flex gap-4">
                <button
                  type="button"
                  aria-label="Produits précédents"
                  onClick={() => scroll(-1)}
                  className="cursor-pointer"
                >
                  <ArrowLeft />
                </button>
                <button
                  type="button"
                  aria-label="Produits suivants"
                  onClick={() => scroll(1)}
                  className="cursor-pointer"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
            <div ref={scroller} className="no-scrollbar mt-8 flex snap-x gap-4 overflow-x-auto">
              {recommendations.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  className="w-[65vw] max-w-[260px] shrink-0 snap-start"
                />
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Button
                asChild
                variant="outline"
                className="rounded-none border-primary bg-transparent"
              >
                <Link to="/boutique">
                  Tous les produits <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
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

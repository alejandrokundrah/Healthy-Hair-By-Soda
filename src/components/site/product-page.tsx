import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  ZoomIn,
} from "lucide-react";
import { DropletArt, HerbArt, LotusIcon, ShowerArt } from "@/components/site/ritual-icons";
import { BrandLogo } from "@/components/site/brand-logo";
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

export function ProductPage({ product }: { product: Product }) {
  const { cart, setCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [bagOpen, setBagOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [detail, setDetail] = useState(false);
  const [favorite, setFavorite] = useState(false);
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
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-plum px-4 py-2 text-center text-[0.65rem] font-semibold tracking-[0.16em] text-plum-foreground uppercase">
        Vos cheveux, votre rituel · Hair By Soda
      </div>
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-5 sm:px-8">
          <Link to="/" className="text-xs font-semibold hover:text-primary">
            Boutique
          </Link>
          <Link
            to="/"
            aria-label="Accueil Hair By Soda"
            className="flex items-center gap-2 text-primary"
          >
            <BrandLogo />
            <SenegalFlag />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="relative justify-self-end rounded-full"
            onClick={() => setBagOpen(true)}
            aria-label={`Ouvrir le panier (${count} articles)`}
          >
            <ShoppingBag />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[0.6rem] text-primary-foreground">
                {count}
              </span>
            )}
          </Button>
        </div>
      </header>
      <main>
        <section className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-8 lg:pt-12 lg:pb-24">
          <nav
            aria-label="Fil d’Ariane"
            className="mb-7 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary">
              Accueil
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/" className="hover:text-primary">
              Boutique
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">{product.name}</span>
          </nav>
          <div className="grid gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <div className="flex gap-3 sm:flex-col">
                {[false, true].map((isDetail) => (
                  <button
                    key={String(isDetail)}
                    type="button"
                    aria-label={isDetail ? "Voir l’étiquette" : "Voir le produit entier"}
                    aria-pressed={detail === isDetail}
                    onClick={() => setDetail(isDetail)}
                    className={cn(
                      "h-20 w-16 shrink-0 overflow-hidden rounded-xl border bg-secondary p-2 transition",
                      detail === isDetail ? "border-primary ring-1 ring-primary" : "border-border",
                    )}
                  >
                    <img
                      src={product.image}
                      alt=""
                      className={cn("h-full w-full object-contain", isDetail && "scale-[1.7]")}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={`Agrandir l’image de ${product.name}`}
                className="relative flex aspect-[4/5] min-w-0 flex-1 items-center justify-center overflow-hidden rounded-3xl bg-secondary p-10"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={800}
                  fetchPriority="high"
                  className={cn(
                    "h-full max-h-[530px] w-full object-contain transition-transform duration-300",
                    detail && "scale-[1.8]",
                  )}
                />
                <span className="absolute right-4 bottom-4 rounded-full bg-background p-3 text-primary">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>
            </div>
            <div className="lg:pt-5">
              <p className="text-xs font-bold tracking-[0.19em] text-primary uppercase">
                {product.category}
              </p>
              <div className="mt-3 flex items-start justify-between gap-3">
                <h1 className="font-display text-4xl leading-tight font-medium text-primary sm:text-5xl">
                  {product.name}
                </h1>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 rounded-full"
                  aria-label="Ajouter aux favoris"
                  aria-pressed={favorite}
                  onClick={() => setFavorite(!favorite)}
                >
                  <Heart className={favorite ? "fill-primary text-primary" : ""} />
                </Button>
              </div>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">
                {product.description}
              </p>
              <div className="mt-6 border-y border-border py-5">
                <p className="text-xs text-muted-foreground">Prix</p>
                <p className="mt-1 text-2xl font-bold">{formatPrice(product.price)}</p>
                <p className="mt-1 text-[0.7rem] text-muted-foreground">
                  Prix indicatif · Aperçu de la boutique
                </p>
              </div>
              <p className="mt-6 text-xs font-semibold">Format</p>
              <span className="mt-3 inline-flex rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground">
                {product.size}
              </span>
              <p className="mt-7 text-xs font-semibold">Quantité</p>
              <div className="mt-3 flex gap-3">
                <div className="flex shrink-0 items-center rounded-full border border-border">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    disabled={quantity === 1}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Diminuer la quantité"
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <output aria-label="Quantité choisie" className="w-7 text-center text-sm">
                    {quantity}
                  </output>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Augmenter la quantité"
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
                <Button
                  variant="outline"
                  className="h-10 flex-1 rounded-full border-primary text-primary"
                  onClick={() => {
                    add();
                    setBagOpen(true);
                  }}
                >
                  Ajouter au panier <ShoppingBag className="h-4 w-4" />
                </Button>
              </div>
              <Button
                className="mt-3 w-full rounded-full"
                onClick={() => {
                  add();
                  setPreviewOpen(true);
                }}
              >
                Aperçu de la commande <ArrowRight className="h-4 w-4" />
              </Button>
              <div className="mt-6 flex flex-wrap gap-5 text-xs text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Le format choisi
                </span>
                <span className="flex items-center gap-2">
                  <LotusIcon className="h-4 w-4 text-primary" />
                  Pensé pour votre routine
                </span>
              </div>
              <Accordion type="single" collapsible className="mt-7">
                <AccordionItem value="details">
                  <AccordionTrigger>Détails du produit</AccordionTrigger>
                  <AccordionContent className="leading-6 text-muted-foreground">
                    {product.description} Contenance : {product.size}. Consultez l’emballage pour le
                    mode d’emploi et les précautions.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="delivery">
                  <AccordionTrigger>Livraison et retours</AccordionTrigger>
                  <AccordionContent className="leading-6 text-muted-foreground">
                    Les zones et frais de livraison et les conditions de retour seront confirmés
                    avant l’ouverture des commandes. Aucune commande ni aucun paiement n’est traité
                    sur cet aperçu.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
          <h2 className="text-center font-display text-4xl text-primary sm:text-5xl">
            Les préférés de nos clientes
          </h2>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Découvrez le reste de votre rituel Hair By Soda.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {recommendations.map((item) => (
              <article key={item.id}>
                <Link
                  to="/products/$productId"
                  params={{ productId: item.id }}
                  aria-label={`Voir ${item.name}`}
                  className="block aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-secondary/40 p-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    width={400}
                    height={500}
                    className="h-full w-full object-contain transition-transform hover:scale-105"
                  />
                </Link>
                <p className="mt-4 text-[0.6rem] font-bold tracking-[0.14em] text-primary uppercase">
                  {item.category}
                </p>
                <Link
                  to="/products/$productId"
                  params={{ productId: item.id }}
                  className="mt-1 block font-display text-xl font-semibold"
                >
                  {item.name}
                </Link>
                <p className="mt-2 text-sm font-semibold">
                  {formatPrice(item.price)}{" "}
                  <span className="ml-2 text-xs font-normal text-muted-foreground">
                    {item.size}
                  </span>
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="mx-auto mt-10 max-w-7xl border-t border-border px-4 py-16 sm:px-8">
          <h2 className="text-center font-display text-4xl text-primary sm:text-5xl">
            Un peu de soin. Un beau rituel.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-6 text-muted-foreground">
            Trouvez votre rythme avec des soins pour le cuir chevelu, les longueurs et le coiffage.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Nettoyer",
                Art: ShowerArt,
                text: "Repartez à neuf avec le Shampoing Botanic.",
              },
              {
                title: "Hydrater",
                Art: DropletArt,
                text: "Découvrez le Spray Hydratant et le Beurre Fouetté Capillaire.",
              },
              {
                title: "Nourrir",
                Art: HerbArt,
                text: "Complétez avec le Macérat Huileux et le Miracle Oil.",
              },
            ].map((step) => (
              <div key={step.title} className="rounded-2xl bg-secondary/60 p-8">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-background">
                  <step.Art className="h-10 w-10" />
                </span>
                <h3 className="mt-5 font-display text-3xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-border p-6 text-center">
            <h3 className="font-display text-2xl text-primary">Votre avis compte</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Les avis clients vérifiés apparaîtront ici dès qu’ils seront disponibles.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
          <h2 className="text-center font-display text-4xl text-primary sm:text-5xl">
            Questions fréquentes
          </h2>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            L’essentiel à savoir sur le produit et cet aperçu.
          </p>
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={String(i)}
                className="rounded-xl border-0 bg-secondary/50 px-5"
              >
                <AccordionTrigger className="text-left text-sm">{faq.question}</AccordionTrigger>
                <AccordionContent className="leading-6 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
          <h2 className="text-center font-display text-4xl text-primary sm:text-5xl">
            Vos essentiels
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {products.map((item) => (
              <Link
                key={item.id}
                to="/products/$productId"
                params={{ productId: item.id }}
                className="aspect-square rounded-2xl bg-blush/60 p-5"
                aria-label={`Découvrir ${item.name}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  width={250}
                  height={250}
                  className="h-full w-full object-contain"
                />
              </Link>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="rounded-3xl bg-secondary px-7 py-12 text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
              Vos cheveux, votre rituel
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              De beaux cheveux, ça commence avec vous.
            </h2>
            <Button asChild className="mt-7 rounded-full">
              <Link to="/">
                Découvrir la collection <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <footer className="bg-plum px-6 py-12 text-plum-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <BrandLogo />
            <p className="mt-4 text-xs opacity-75">Des soins attentionnés au quotidien.</p>
          </div>
          <Link to="/" className="text-sm hover:underline">
            Retour à la boutique
          </Link>
        </div>
        <p className="mx-auto mt-10 max-w-7xl border-t border-plum-foreground/20 pt-6 text-xs opacity-70">
          © 2026 Hair By Soda. Tous droits réservés.
        </p>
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

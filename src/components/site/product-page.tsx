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
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";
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
      question: "Which size is available?",
      answer: `${product.name} is available in the ${product.size} size shown on the packaging.`,
    },
    {
      question: "How do I use this product?",
      answer:
        "Follow the directions on your product packaging. Full application instructions will be added once confirmed by Hair By Soda.",
    },
    {
      question: "Where can I find the ingredients?",
      answer:
        "Check the ingredient list on your product packaging. A complete verified ingredient list is not available on this preview yet.",
    },
    {
      question: "Can I place an order now?",
      answer:
        "This is a storefront preview. You can explore products and build your bag, but payments and order placement are not connected yet.",
    },
    {
      question: "Are these the final prices?",
      answer:
        "The prices currently shown are sample USD prices. Final prices will be confirmed by Hair By Soda before orders open.",
    },
  ];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-plum px-4 py-2 text-center text-[0.65rem] font-semibold tracking-[0.16em] text-plum-foreground uppercase">
        Your hair, your ritual · Hair By Soda
      </div>
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-5 sm:px-8">
          <Link to="/" className="text-xs font-semibold hover:text-primary">
            Shop all
          </Link>
          <Link to="/" aria-label="Hair By Soda home">
            <BrandLogo />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="relative justify-self-end rounded-full"
            onClick={() => setBagOpen(true)}
            aria-label={`Open shopping bag with ${count} items`}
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
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/" className="hover:text-primary">
              Shop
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
                    aria-label={isDetail ? "Show label detail" : "Show full product"}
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
                aria-label={`Enlarge ${product.name} image`}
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
                  aria-label="Save product to favorites"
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
                <p className="text-xs text-muted-foreground">Price</p>
                <p className="mt-1 text-2xl font-bold">{formatPrice(product.price)}</p>
                <p className="mt-1 text-[0.7rem] text-muted-foreground">
                  Sample USD price · Storefront preview
                </p>
              </div>
              <p className="mt-6 text-xs font-semibold">Size</p>
              <span className="mt-3 inline-flex rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground">
                {product.size}
              </span>
              <p className="mt-7 text-xs font-semibold">Quantity</p>
              <div className="mt-3 flex gap-3">
                <div className="flex shrink-0 items-center rounded-full border border-border">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    disabled={quantity === 1}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <output aria-label="Selected quantity" className="w-7 text-center text-sm">
                    {quantity}
                  </output>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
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
                  Add to bag <ShoppingBag className="h-4 w-4" />
                </Button>
              </div>
              <Button
                className="mt-3 w-full rounded-full"
                onClick={() => {
                  add();
                  setPreviewOpen(true);
                }}
              >
                Preview checkout <ArrowRight className="h-4 w-4" />
              </Button>
              <div className="mt-6 flex flex-wrap gap-5 text-xs text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Your selected size
                </span>
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Made for your ritual
                </span>
              </div>
              <Accordion type="single" collapsible className="mt-7">
                <AccordionItem value="details">
                  <AccordionTrigger>Product details</AccordionTrigger>
                  <AccordionContent className="leading-6 text-muted-foreground">
                    {product.description} Bottle size: {product.size}. Refer to the packaging for
                    directions and precautions.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="delivery">
                  <AccordionTrigger>Delivery & returns</AccordionTrigger>
                  <AccordionContent className="leading-6 text-muted-foreground">
                    Delivery locations, shipping costs and return terms will be confirmed before
                    checkout opens. No orders or payments are processed in this preview.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
          <h2 className="text-center font-display text-4xl text-primary sm:text-5xl">
            Customer favourites
          </h2>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Discover the rest of your Hair By Soda ritual.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {recommendations.map((item) => (
              <article key={item.id}>
                <Link
                  to="/products/$productId"
                  params={{ productId: item.id }}
                  aria-label={`View ${item.name}`}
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
            A little care. A beautiful ritual.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-6 text-muted-foreground">
            Find your rhythm with thoughtful care for your scalp, lengths and everyday styling.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { title: "Cleanse", text: "Start fresh with Shampoing Botanic." },
              { title: "Hydrate", text: "Explore Spray Hydratant and Beurre Fouetté Capillaire." },
              {
                title: "Nourish",
                text: "Complete your collection with Macérat Huileux and Miracle Oil.",
              },
            ].map((step) => (
              <div key={step.title} className="rounded-2xl bg-secondary/60 p-8">
                <Sparkles className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-display text-3xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-border p-6 text-center">
            <h3 className="font-display text-2xl text-primary">Your experience matters</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Verified customer reviews will appear here when available.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
          <h2 className="text-center font-display text-4xl text-primary sm:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            A few things to know about your product and this preview.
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
            Meet your shelf essentials
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {products.map((item) => (
              <Link
                key={item.id}
                to="/products/$productId"
                params={{ productId: item.id }}
                className="aspect-square rounded-2xl bg-blush/60 p-5"
                aria-label={`Explore ${item.name}`}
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
              Your hair, your ritual
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              Good hair days start with you.
            </h2>
            <Button asChild className="mt-7 rounded-full">
              <Link to="/">
                Explore the collection <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <footer className="bg-plum px-6 py-12 text-plum-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <BrandLogo />
            <p className="mt-4 text-xs opacity-75">Thoughtful care for your everyday ritual.</p>
          </div>
          <Link to="/" className="text-sm hover:underline">
            Back to the shop
          </Link>
        </div>
        <p className="mx-auto mt-10 max-w-7xl border-t border-plum-foreground/20 pt-6 text-xs opacity-70">
          © 2026 Hair By Soda. All rights reserved.
        </p>
      </footer>
      <Sheet open={bagOpen} onOpenChange={setBagOpen}>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle className="font-display text-3xl">Your bag ({count})</SheetTitle>
            <SheetDescription>Your selected hair rituals for this visit.</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-6">
            {cart.length === 0 ? (
              <p className="py-8 text-muted-foreground">Your bag is empty.</p>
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
                          aria-label={`Decrease ${item.name} quantity`}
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
                          aria-label={`Increase ${item.name} quantity`}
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
              <span>Subtotal</span>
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
              Preview checkout <ArrowRight />
            </Button>
          </div>
        </SheetContent>
      </Sheet>
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-3xl">Your ritual is ready</DialogTitle>
            <DialogDescription>
              This storefront preview does not process payments yet. Your {count} items will stay in
              the bag for this visit.
            </DialogDescription>
          </DialogHeader>
          <p className="flex justify-between rounded-xl bg-secondary p-4">
            <span>Bag subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </p>
          <Button onClick={() => setPreviewOpen(false)}>Continue shopping</Button>
        </DialogContent>
      </Dialog>
      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{product.name}</DialogTitle>
            <DialogDescription>Product packaging detail</DialogDescription>
          </DialogHeader>
          <img
            src={product.image}
            alt={`${product.name} enlarged packaging`}
            width={600}
            height={800}
            className="max-h-[70vh] w-full object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

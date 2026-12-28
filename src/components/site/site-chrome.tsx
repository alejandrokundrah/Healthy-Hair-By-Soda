import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bookmark,
  Instagram,
  Minus,
  Music2,
  Plus,
  Search,
  ShoppingCart,
} from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";
import { ContactInfo } from "@/components/site/contact-info";
import { OrderDialog } from "@/components/site/order-dialog";
import { PaymentMethods } from "@/components/site/payment-methods";
import { SenegalFlag } from "@/components/site/senegal-flag";
import { useShop } from "@/components/site/shop-context";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { addCartLine, getCartCount, getCartSubtotal, setCartLineQuantity } from "@/lib/cart";
import { ORDER_WHATSAPP } from "@/lib/order";
import { formatPrice, products, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/soda_hair_99", icon: Instagram },
  { label: "TikTok", href: "https://www.tiktok.com/@soda_hair", icon: Music2 },
];

const navLinks = [
  { label: "Besoins", hash: "concerns" },
  { label: "À propos", hash: "about" },
  { label: "Questions", hash: "faq" },
];

const navLink = "text-sm text-muted-foreground hover:text-primary";

export function ProductCard({
  product,
  className,
  showDescription,
}: {
  product: Product;
  className?: string;
  showDescription?: boolean;
}) {
  const { setCart, setBagOpen, wishlist, toggleWishlist } = useShop();
  const saved = wishlist.includes(product.id);
  return (
    <article
      className={cn(
        "group relative flex flex-col border border-border bg-background transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10",
        className,
      )}
    >
      <Link
        to="/products/$productId"
        params={{ productId: product.id }}
        aria-label={`Voir ${product.name}`}
        className="block aspect-square min-h-0 overflow-hidden bg-secondary p-6"
      >
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-contain drop-shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
        />
      </Link>
      <button
        type="button"
        aria-label={`${saved ? "Retirer" : "Ajouter"} ${product.name} ${saved ? "des" : "aux"} favoris`}
        aria-pressed={saved}
        onClick={() => toggleWishlist(product.id)}
        className="absolute top-2 right-2 cursor-pointer p-2 text-primary"
      >
        <Bookmark className={cn("h-4 w-4", saved && "fill-primary")} />
      </button>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="text-sm uppercase">{product.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{product.size}</p>
        {showDescription && (
          <p className="mt-2 text-xs leading-5 text-muted-foreground">{product.description}</p>
        )}
        <p className="mt-2 mb-3 font-bold">{formatPrice(product.price)}</p>
        <Button
          variant="outline"
          className="mt-auto rounded-none border-primary bg-transparent"
          aria-label={`Ajouter ${product.name} au panier`}
          onClick={() => {
            setCart((lines) => addCartLine(lines, product.id));
            setBagOpen(true);
          }}
        >
          Ajouter <Plus />
        </Button>
      </div>
    </article>
  );
}

export function SiteHeader() {
  const { cart } = useShop();
  const { setBagOpen } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const count = getCartCount(cart);
  const results = query.trim()
    ? products.filter((item) =>
        `${item.name} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : [];
  const search = (
    <div className="relative">
      <Search className="absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Rechercher un produit"
        placeholder="Rechercher…"
        className="h-9 w-full border-b border-border bg-transparent pl-6 text-sm outline-none focus:border-primary"
      />
      {query.trim() && (
        <div className="absolute top-11 right-0 z-30 w-64 border border-border bg-background p-2 shadow-lg">
          {results.length === 0 && (
            <p className="p-3 text-xs text-muted-foreground">Aucun résultat.</p>
          )}
          {results.map((item) => (
            <Link
              key={item.id}
              to="/products/$productId"
              params={{ productId: item.id }}
              onClick={() => {
                setQuery("");
                setMenuOpen(false);
              }}
              className="block p-3 text-sm hover:bg-secondary"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
  return (
    <header className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-5 sm:px-8">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setMenuOpen(true)}
          className="cursor-pointer md:hidden"
        >
          {/* Two uneven bars, in the logo pink */}
          <svg viewBox="0 0 24 24" className="h-7 w-7 text-brand" aria-hidden="true">
            <path
              d="M3 8.5h18M3 15.5h11"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <Link to="/" aria-label="Accueil Hair By Soda" className="flex items-center gap-2">
          <BrandLogo />
          <SenegalFlag />
        </Link>
      </div>
      <nav aria-label="Navigation principale" className="hidden gap-9 md:flex">
        <Link to="/boutique" className={navLink} activeProps={{ className: "text-primary" }}>
          Boutique
        </Link>
        {navLinks.map((item) => (
          <Link key={item.hash} to="/" hash={item.hash} className={navLink}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-5">
        <div className="hidden w-36 lg:block">{search}</div>
        <button
          type="button"
          onClick={() => setBagOpen(true)}
          aria-label={`Ouvrir le panier (${count} articles)`}
          className={cn(navLink, "flex cursor-pointer items-center gap-2 whitespace-nowrap")}
        >
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">
            Panier{" "}
            <span
              key={count}
              className={cn("inline-block", count > 0 && "animate-pop text-primary")}
            >
              ({count})
            </span>
          </span>
        </button>
      </div>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle className="font-display text-3xl">Menu</SheetTitle>
            <SheetDescription>Parcourir la boutique</SheetDescription>
          </SheetHeader>
          <div className="space-y-5 px-6">
            {search}
            <Link to="/boutique" onClick={() => setMenuOpen(false)} className="block text-lg">
              Boutique
            </Link>
            {navLinks.map((item) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                onClick={() => setMenuOpen(false)}
                className="block text-lg"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

export function SiteFooter() {
  const footerTitle = "font-display text-2xl text-brand";
  return (
    <>
      <section data-reveal className="bg-brand text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-md font-display text-4xl leading-tight sm:text-5xl">
            Un conseil pour votre rituel ?
          </h2>
          <a
            href={`https://wa.me/${ORDER_WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
            className="group flex h-12 items-center justify-between gap-12 bg-white px-5 text-sm text-primary"
          >
            Écrivez-nous sur WhatsApp{" "}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
          </a>
        </div>
      </section>
      <footer data-reveal>
        <div className="mx-auto grid max-w-[1200px] divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="px-6 py-10">
            <BrandLogo />
            <p className="mt-4 text-sm text-muted-foreground">
              Des soins attentionnés au quotidien.
            </p>
            <div className="mt-8 flex gap-4">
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
          <div className="px-6 py-10 text-center">
            <h3 className={footerTitle}>
              <Link to="/boutique">Boutique</Link>
            </h3>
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
          <div className="px-6 py-10 text-center">
            <h3 className={footerTitle}>Aide</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: "Questions fréquentes", hash: "faq" },
                { label: "Notre histoire", hash: "about" },
              ].map((item) => (
                <li key={item.hash}>
                  <Link to="/" hash={item.hash} className="hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="px-6 py-10">
            <h3 className={footerTitle}>Contact</h3>
            <ContactInfo />
            <PaymentMethods className="mt-6" />
          </div>
        </div>
        <p className="border-t border-border py-5 text-center text-xs text-muted-foreground">
          © 2026 Hair By Soda. Tous droits réservés.
        </p>
      </footer>
    </>
  );
}

export function CartDrawer() {
  const { cart, setCart, bagOpen, setBagOpen } = useShop();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const count = getCartCount(cart);
  const subtotal = getCartSubtotal(cart, products);
  return (
    <>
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
              className="mt-5 w-full rounded-none"
              onClick={() => {
                setBagOpen(false);
                setCheckoutOpen(true);
              }}
            >
              Commander <ArrowRight />
            </Button>
          </div>
        </SheetContent>
      </Sheet>
      <OrderDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
}

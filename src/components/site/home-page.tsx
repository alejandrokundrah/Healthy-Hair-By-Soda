import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Droplet, Leaf, Plus, ShowerHead } from "lucide-react";
import { useShop } from "@/components/site/shop-context";
import { ProductCard, SiteFooter, SiteHeader } from "@/components/site/site-chrome";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FREE_SHIPPING_FROM, formatPrice, products } from "@/lib/products";
import { cn } from "@/lib/utils";

// Photo: Adam Winger, https://unsplash.com/photos/hairstylist-blow-drying-client-hair-FkAZqQJTbXM
const salonImage =
  "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?fm=jpg&q=75&w=1200&auto=format&fit=crop";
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

const promises = [
  {
    title: "Formules inspirées des salons",
    text: "Les gestes du salon, à la maison.",
    Icon: ShowerHead,
  },
  {
    title: "Ingrédients choisis avec soin",
    text: "Une attention portée à chaque formule.",
    Icon: Leaf,
  },
  { title: "Pour chaque routine capillaire", text: "Du lavage au coiffage.", Icon: Droplet },
];

const section = "mx-auto max-w-[1200px] scroll-mt-6 px-4 py-14 sm:px-8";
const title = "font-display text-3xl sm:text-4xl";

export function HomePage() {
  const { setBagOpen } = useShop();
  const [concern, setConcern] = useState("Tous les cheveux");
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) =>
    scroller.current?.scrollBy({ left: direction * 276, behavior: "smooth" });
  const filtered = products.filter((product) => product.concerns.includes(concern));
  const choose = (name: string) => {
    setConcern(name);
    document.getElementById("favourites")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background">
      <p className="bg-brand px-4 py-2.5 text-center text-xs font-semibold text-white">
        Livraison offerte dès {formatPrice(FREE_SHIPPING_FROM)}
      </p>
      <SiteHeader />
      <main>
        <section aria-label="Collection à la une" className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="border border-border p-3">
            <div className="grid items-center gap-8 bg-secondary p-6 sm:p-12 lg:grid-cols-2">
              <div>
                <p className="animate-rise text-sm text-secondary-foreground">
                  Des soins de salon, pensés pour vous
                </p>
                <h1 className="animate-rise [animation-delay:120ms] mt-4 font-display text-5xl leading-none uppercase sm:text-6xl">
                  La beauté rend le monde <span className="text-brand italic">parfait.</span>
                </h1>
                <p className="animate-rise [animation-delay:240ms] mt-5 max-w-md text-sm leading-6 text-muted-foreground">
                  Des soins attentionnés pour un cuir chevelu plus sain, des longueurs plus douces
                  et vos plus beaux cheveux.
                </p>
                <Button
                  asChild
                  className="animate-rise [animation-delay:360ms] mt-7 h-12 rounded-none px-8"
                >
                  <a href="#bestsellers">
                    Voir les best-sellers <ArrowRight />
                  </a>
                </Button>
              </div>
              <div className="flex h-72 items-end justify-center gap-6 sm:h-[26rem]">
                <div className="animate-rise [animation-delay:200ms] flex h-full min-w-0 justify-center">
                  <img
                    src={products[1]?.image}
                    alt="Hair By Soda Shampoing Botanic"
                    fetchPriority="high"
                    className="animate-float h-full min-w-0 object-contain drop-shadow-xl"
                  />
                </div>
                <div className="animate-rise [animation-delay:400ms] flex h-4/5 min-w-0 justify-center">
                  <img
                    src={products[0]?.image}
                    alt="Hair By Soda Macérat Huileux"
                    className="animate-float [animation-delay:-2.5s] h-full min-w-0 object-contain drop-shadow-xl"
                  />
                </div>
              </div>
            </div>
          </div>
          <ul
            data-reveal
            className="grid divide-y divide-border border-x border-b border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          >
            {promises.map(({ title: name, text, Icon }) => (
              <li key={name} className="flex items-center gap-4 p-5">
                <Icon
                  className="h-7 w-7 shrink-0 text-brand"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-bold">{name}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section data-reveal id="bestsellers" className={section}>
          <div className="flex items-center justify-between gap-4">
            <h2 className={title}>Best-sellers</h2>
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
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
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
                Voir toute la boutique <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>

        <section data-reveal id="concerns" className={cn(section, "border-t border-border")}>
          <h2 className={title}>Choisir selon vos besoins</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {concerns.map((item) => (
              <button
                type="button"
                key={item.name}
                onClick={() => choose(item.name)}
                aria-label={`Voir les produits : ${item.title}`}
                className="group cursor-pointer border border-border text-left"
              >
                <div className="aspect-[4/3.4] overflow-hidden bg-secondary">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm uppercase">{item.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section data-reveal id="favourites" className={cn(section, "border-t border-border")}>
          <h2 className={title}>Tous nos soins</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Tous les cheveux", ...concerns.map((item) => item.name)].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={concern === name}
                onClick={() => setConcern(name)}
                className={cn(
                  "cursor-pointer border px-4 py-2 text-xs",
                  concern === name
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary",
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <div
            key={concern}
            className="animate-rise mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Button
            variant="outline"
            className="mx-auto mt-8 flex rounded-none border-primary bg-transparent"
            onClick={() => setBagOpen(true)}
          >
            Voir mon panier <ArrowRight />
          </Button>
        </section>

        <section data-reveal id="about" className={cn(section, "border-t border-border")}>
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <img
              src={salonImage}
              alt="Coiffeuse séchant les cheveux d’une cliente"
              loading="lazy"
              className="aspect-[4/3] w-full bg-secondary object-cover"
            />
            <div>
              <h2 className={title}>De beaux cheveux vont à tout le monde.</h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Des soins professionnels pour des cheveux visiblement sains et vos plus belles
                journées.
              </p>
              <p className="mt-3 text-sm">Fondée par @soda_mbaye6</p>
              <Button asChild className="mt-6 h-12 rounded-none px-8">
                <a href="#concerns">
                  Trouver mon rituel <ArrowRight />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section data-reveal id="faq" className={cn(section, "max-w-3xl border-t border-border")}>
          <h2 className={cn(title, "text-center")}>Questions fréquentes</h2>
          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={String(index)}
                className="border border-border px-5"
              >
                <AccordionTrigger className="py-5 text-left text-base hover:no-underline [&>svg]:hidden [&[data-state=open]>span]:rotate-45">
                  {faq.question}
                  <span aria-hidden="true" className="ml-4 text-primary transition-transform">
                    <Plus className="h-5 w-5" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 leading-7 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

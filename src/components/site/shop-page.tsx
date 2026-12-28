import { useState } from "react";
import { ProductCard, SiteFooter, SiteHeader } from "@/components/site/site-chrome";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";

const all = "Tous";
const filters = [all, ...new Set(products.flatMap((product) => product.concerns))].filter(
  (name) => name !== "Tous les cheveux",
);

const sorts = [
  { value: "default", label: "Notre sélection" },
  { value: "asc", label: "Prix croissant" },
  { value: "desc", label: "Prix décroissant" },
];

export function ShopPage() {
  const [filter, setFilter] = useState(all);
  const [sort, setSort] = useState("default");
  const shown = products.filter((product) => filter === all || product.concerns.includes(filter));
  if (sort !== "default") {
    shown.sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  }
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 pt-6 pb-16 sm:px-8">
        <h1 className="animate-rise font-display text-4xl uppercase sm:text-5xl">Boutique</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
          Tous les soins Hair By Soda, pour laver, hydrater et nourrir vos cheveux.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
          <div className="flex flex-wrap gap-2">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
                className={cn(
                  "cursor-pointer border px-4 py-2 text-xs",
                  filter === name
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary",
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs">
            Trier par
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="border border-border bg-background px-3 py-2"
            >
              {sorts.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-4 text-xs text-muted-foreground" aria-live="polite">
          {shown.length} produit{shown.length > 1 ? "s" : ""}
        </p>
        <div
          key={filter + sort}
          className="animate-rise mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          {shown.map((product) => (
            <ProductCard key={product.id} product={product} showDescription />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

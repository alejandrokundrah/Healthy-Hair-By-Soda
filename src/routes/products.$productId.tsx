import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductPage } from "@/components/site/product-page";

export const Route = createFileRoute("/products/$productId")({
  beforeLoad: ({ params }) => {
    if (!products.some((product) => product.id === params.productId)) throw notFound();
  },
  head: ({ params }) => {
    const product = products.find((item) => item.id === params.productId);
    const title = product ? `${product.name} | Hair By Soda` : "Produit introuvable | Hair By Soda";
    const description = product?.description ?? "Découvrez la collection Hair By Soda.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductRoute,
  notFoundComponent: () => (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background text-foreground">
      <h1 className="font-display text-5xl">Produit introuvable</h1>
      <Link to="/" className="bg-primary px-6 py-3 text-sm text-primary-foreground">
        Retour à la boutique
      </Link>
    </main>
  ),
});

function ProductRoute() {
  const { productId } = Route.useParams();
  const product = products.find((item) => item.id === productId);
  return product ? <ProductPage key={product.id} product={product} /> : null;
}

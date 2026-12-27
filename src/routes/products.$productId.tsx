import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductPage } from "@/components/site/product-page";

export const Route = createFileRoute("/products/$productId")({
  beforeLoad: ({ params }) => {
    if (!products.some((product) => product.id === params.productId)) throw notFound();
  },
  head: ({ params }) => {
    const product = products.find((item) => item.id === params.productId);
    const title = product ? `${product.name} | Hair By Soda` : "Product not found | Hair By Soda";
    const description = product?.description ?? "Discover the Hair By Soda collection.";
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
      <h1 className="font-display text-5xl">Product not found</h1>
      <Link to="/" className="text-primary underline">
        Back to the shop
      </Link>
    </main>
  ),
});

function ProductRoute() {
  const { productId } = Route.useParams();
  const product = products.find((item) => item.id === productId);
  return product ? <ProductPage key={product.id} product={product} /> : null;
}

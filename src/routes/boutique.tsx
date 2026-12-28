import { createFileRoute } from "@tanstack/react-router";
import { ShopPage } from "@/components/site/shop-page";

export const Route = createFileRoute("/boutique")({
  head: () => ({
    meta: [
      { title: "Boutique | Hair By Soda" },
      { name: "description", content: "Tous les soins capillaires Hair By Soda." },
    ],
  }),
  component: ShopPage,
});

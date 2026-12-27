import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hair By Soda | Soins capillaires inspirés des salons" },
      {
        name: "description",
        content:
          "Découvrez Hair By Soda : des soins inspirés des salons pour chaque besoin, du cuir chevelu à l’hydratation et la réparation.",
      },
      { property: "og:title", content: "Hair By Soda" },
      {
        property: "og:description",
        content: "Des soins capillaires inspirés des salons pour vos plus beaux cheveux.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hair Trigger Professional | Salon-inspired haircare" },
      {
        name: "description",
        content:
          "Discover Hair Trigger Professional: thoughtful, salon-inspired haircare rituals for every concern, from scalp balance to hydration and repair.",
      },
      { property: "og:title", content: "Hair Trigger Professional" },
      {
        property: "og:description",
        content: "Salon-inspired haircare rituals for your very best hair days.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

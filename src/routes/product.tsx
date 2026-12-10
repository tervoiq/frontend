import { createFileRoute } from "@tanstack/react-router";
import { PlatformOverview } from "@/components/product/PlatformOverview";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Tervoiq Product: API Performance Intelligence" },
      {
        name: "description",
        content:
          "Explore Tervoiq's API registry, request records, performance metrics and operational reporting capabilities.",
      },
      { property: "og:title", content: "Tervoiq Product: API Performance Intelligence" },
      {
        property: "og:description",
        content:
          "A deeper perspective on API management, performance records and operational visibility.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlatformOverview,
});

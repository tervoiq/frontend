import { createFileRoute } from "@tanstack/react-router";
import { PlatformOverview } from "@/components/product/PlatformOverview";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Tervoiq Product: API Performance Intelligence" },
      {
        name: "description",
        content:
          "Discover Tervoiq core: a shared workspace for API services, performance signals, incident follow-up and operational reporting.",
      },
      { property: "og:title", content: "Tervoiq core: API Operations and Performance Intelligence" },
      {
        property: "og:description",
        content:
          "Organize API services, review performance signals, follow incidents and turn operational history into clearer decisions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlatformOverview,
});

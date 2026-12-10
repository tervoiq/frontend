import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { Welcome } from "@/components/home/Welcome";
import { Features } from "@/components/home/Features";
import { HowItWorks } from "@/components/home/HowItWorks";
import { DashboardPreview } from "@/components/home/DashboardPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { Pricing } from "@/components/home/Pricing";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tervoiq: API Observability & Performance Intelligence" },
      {
        name: "description",
        content:
          "Gain visibility into API inventories, request records, performance observations and service incidents with Tervoiq.",
      },
      { property: "og:title", content: "Tervoiq: API Observability & Performance Intelligence" },
      {
        property: "og:description",
        content:
          "Organize API information and understand service operations through a centralized observability platform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <Welcome />
      <Features />
      <HowItWorks />
      <DashboardPreview />
      <Testimonials />
      <Pricing />
      <About />
      <Contact />
    </main>
  );
}

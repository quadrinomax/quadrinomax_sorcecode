import { createFileRoute } from "@tanstack/react-router";
import {
  Nav,
  Hero,
  Solutions,
  Industries,
  Expertise,
  Training,
  Insights,
  About,
  HowWeWork,
  FAQ,
  CTA,
  Footer,
} from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QuadrinoMAX — Technology, Research & Security" },
      {
        name: "description",
        content:
          "QuadrinoMAX delivers cybersecurity, digital forensics, research and development, training, and technology consultancy.",
      },
      { property: "og:title", content: "QuadrinoMAX — Technology, Research & Security" },
      {
        property: "og:description",
        content:
          "Technology-driven solutions and research-led innovation for security and digital resilience.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <About />
        <HowWeWork />
        <Solutions />
        <Industries />
        <Expertise />
        <Training />
        <Insights />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

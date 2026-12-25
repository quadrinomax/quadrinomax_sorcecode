import { createFileRoute } from "@tanstack/react-router";
import {
  buildPageHead,
  faqJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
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
  head: () =>
    buildPageHead({
      title: "QuadrinoMAX — Technology, Research & Security",
      description:
        "QuadrinoMAX delivers cybersecurity, digital forensics, artificial intelligence research, professional training, and technology consultancy.",
      path: "/",
      keywords: [
        "QuadrinoMAX",
        "cybersecurity",
        "digital forensics",
        "AI security research",
        "drone security",
        "technology consultancy",
        "Ahmedabad",
      ],
      jsonLd: [organizationJsonLd(), websiteJsonLd(), faqJsonLd()],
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

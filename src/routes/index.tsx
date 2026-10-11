import { createFileRoute } from "@tanstack/react-router";
import {
  Nav, Hero, Trust, Landscape, Solutions, Architecture, Dashboard, Industries,
  Metrics, Ecosystem, CaseStudies, Testimonials, Pricing, Insights, About, CTA, Footer,
} from "@/components/site/Sections";
import { ThreatSimulator } from "@/components/site/ThreatSimulator";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quadrinomax Security — Defend What Matters. Secure What Comes Next." },
      { name: "description", content: "AI-driven cybersecurity protecting infrastructure, identities, applications and data with 24/7 security operations." },
      { property: "og:title", content: "Quadrinomax Security — Cybersecurity Intelligence" },
      { property: "og:description", content: "Advanced, AI-driven cybersecurity for modern organizations." },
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
        <Trust />
        <Landscape />
        <Solutions />
        <Architecture />
        <Dashboard />
        <ThreatSimulator />
        <Industries />
        <Metrics />
        <Ecosystem />
        <CaseStudies />
        <Testimonials />
        <Pricing />
        <Insights />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

const rawSiteUrl = import.meta.env["VITE_SITE_URL"];
export const SITE_URL = (
  typeof rawSiteUrl === "string" && rawSiteUrl.trim() ? rawSiteUrl.trim() : "https://quadrinomax.com"
).replace(/\/+$/, "");

export const SITE_NAME = "QuadrinoMAX";
export const DEFAULT_OG_IMAGE = "/main-logo.png";

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export interface PageHeadOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function buildPageHead({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  jsonLd,
}: PageHeadOptions) {
  const canonical = absoluteUrl(path);
  const imageUrl = image.startsWith("http") ? image : absoluteUrl(image);

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { name: "robots", content: noIndex ? "noindex, nofollow" : "index, follow" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonical },
    { property: "og:image", content: imageUrl },
    { property: "og:image:alt", content: `${SITE_NAME} — Technology, Research & Security` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
  ];

  if (keywords && keywords.length > 0) {
    meta.push({ name: "keywords", content: keywords.join(", ") });
  }

  const links = [{ rel: "canonical", href: canonical }];

  const scripts = jsonLd
    ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map((item) => ({
        type: "application/ld+json",
        children: JSON.stringify(item),
      }))
    : [];

  return { meta, links, scripts };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "QuadrinoMAX",
    legalName: "Quadrino Max Private Limited",
    url: SITE_URL,
    logo: absoluteUrl("/main-logo.png"),
    email: "contact@quadrinomax.com",
    description:
      "Cybersecurity, digital forensics, artificial intelligence research, professional training, and technology consultancy.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "A/615, Sanskrit Galleria, Near Subhash Chowk, Memnagar",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380052",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "contact@quadrinomax.com",
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Spanish", "Arabic"],
      },
      {
        "@type": "ContactPoint",
        email: "security@quadrinomax.com",
        contactType: "technical support",
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Technology-driven solutions and research-led innovation for cybersecurity, digital forensics, AI, and digital resilience.",
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  category,
}: {
  name: string;
  description: string;
  path: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: category,
    url: absoluteUrl(path),
    provider: {
      "@type": "Organization",
      name: "QuadrinoMAX",
      url: SITE_URL,
    },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does QuadrinoMAX represent?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "QuadrinoMAX represents our commitment to technology-driven innovation, advanced research, and security-focused solutions. Our Quad Framework — Assess, Innovate, Deliver, and Evolve — reflects the principles that guide our work.",
        },
      },
      {
        "@type": "Question",
        name: "What solutions does QuadrinoMAX specialize in?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We focus on cybersecurity solutions, digital and cyber forensics, artificial intelligence and machine learning, security research and development, drone and emerging technology security, and technology strategy and consulting.",
        },
      },
      {
        "@type": "Question",
        name: "How does the QuadrinoMAX Quad Framework work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our methodology moves through four stages: Understand and Assess, Research and Innovate, Develop and Deliver, and Validate and Evolve.",
        },
      },
      {
        "@type": "Question",
        name: "How can QuadrinoMAX support your organization?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We work with law enforcement agencies, government institutions, enterprises, and academic partners through specialized solutions, applied research, training programmes, and strategic consultancy.",
        },
      },
    ],
  };
}

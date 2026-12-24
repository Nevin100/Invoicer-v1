import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import Navbar from "@/components/Home/Navbar";
import Hero from "@/components/Home/Hero";
import Features from "@/components/Home/Features";
import Pricing from "@/components/Home/Pricing";
import CTA from "@/components/Home/CTA";
import Footer from "@/components/Home/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      founder: { "@type": "Person", name: "Nevin Bali", url: "https://www.nevinbali.me" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "INR" },
        { "@type": "Offer", name: "Pro", price: "499", priceCurrency: "INR" },
      ],
    },
  ],
};

export default function LandingPage() {
  return (
    <main className="bg-[#fcfcfd] min-h-screen antialiased">
      <JsonLd data={structuredData} />
      <Navbar />
      <Hero />
      <Features />
      <CTA/>
      <Pricing />
      <Footer />
     
    </main>
  );
}
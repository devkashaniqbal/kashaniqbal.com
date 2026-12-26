import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import {
  AgencyHero,
  AgencyTechTicker,
  AgencyWork,
  AgencyStats,
  AgencyAbout,
  AgencyWhy,
  AgencySignatureBand,
  AgencyServices,
  AgencyProcess,
  AgencyFAQ,
  AgencyPress,
  AgencyFinalCTA,
} from "@/components/sections/Agency";
import Testimonials from "@/components/Testimonials";
import StatusStrip from "@/components/sections/StatusStrip";
import RoiCalculator from "@/components/sections/RoiCalculator";
import AgencyActivity from "@/components/sections/ActivityFeed";
import { FAQS, PRESS } from "@/lib/content";
import { getGalleryImages } from "@/lib/gallery";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg">
        <AgencyHero />
        <AgencyTechTicker />
        <AgencyWork />
        <StatusStrip />
        <AgencyStats />
        <AgencyAbout />
        <AgencyActivity />
        <Testimonials />
        <AgencyWhy />
        <RoiCalculator />
        <AgencySignatureBand />
        <AgencyServices />
        <AgencyProcess />
        <AgencyFAQ />
        <AgencyPress />
        <AgencyFinalCTA />
      </main>
      <Footer theme="bold" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

const galleryImages = getGalleryImages();

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://kashaniqbal.com/#person",
      name: "Kashan Iqbal",
      url: "https://kashaniqbal.com",
      image: [
        "https://kashaniqbal.com/portrait.png",
        ...galleryImages.map((img) => `https://kashaniqbal.com${img.src}`),
      ],
      jobTitle: "AI Engineer, Full-Stack Developer",
      description:
        "AI engineer and full-stack developer building AI products, automation systems, and Shopify stores.",
      knowsAbout: [
        "AI Engineering",
        "Full-Stack Development",
        "Business Automation",
        "Shopify & E-commerce",
        "Digital Products",
      ],
      sameAs: [
        "https://www.instagram.com/whynot.kashan",
        "https://x.com/mkashaniqbaldev",
        "https://www.linkedin.com/in/kashan-zafar-2b4909397",
        "https://github.com/devkashaniqbal",
        "https://www.facebook.com/profile.php?id=61589595670215",
        "https://medium.com/@kashaniqbal",
        "https://www.youtube.com/@devkashaniqbal",
      ],
      subjectOf: PRESS.map((p) => ({
        "@type": "Article",
        headline: p.headline,
        url: p.href,
        publisher: { "@type": "Organization", name: p.outlet },
      })),
    },
    {
      "@type": "WebSite",
      "@id": "https://kashaniqbal.com/#website",
      url: "https://kashaniqbal.com",
      name: "Kashan Iqbal",
      publisher: { "@id": "https://kashaniqbal.com/#person" },
      inLanguage: "en-US",
    },
    {
      "@type": "WebPage",
      "@id": "https://kashaniqbal.com/#webpage",
      url: "https://kashaniqbal.com",
      name: "Kashan Iqbal — AI Engineer · Full-Stack Developer",
      isPartOf: { "@id": "https://kashaniqbal.com/#website" },
      about: { "@id": "https://kashaniqbal.com/#person" },
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id": "https://kashaniqbal.com/#faq",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    ...(galleryImages.length > 0
      ? [
          {
            "@type": "ImageGallery",
            "@id": "https://kashaniqbal.com/#gallery",
            name: "Kashan Iqbal — behind the build",
            about: { "@id": "https://kashaniqbal.com/#person" },
            image: galleryImages.map((img) => ({
              "@type": "ImageObject",
              contentUrl: `https://kashaniqbal.com${img.src}`,
              url: `https://kashaniqbal.com${img.src}`,
              name: img.alt,
              description: img.alt,
            })),
          },
        ]
      : []),
  ],
};

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Latest from "@/components/sections/Latest";
import {
  PressStrip,
  WorkPreview,
  AboutTeaser,
  FollowBand,
  BookCTA,
} from "@/components/sections/HomeSections";
import { NewsletterCard } from "@/components/Newsletter";
import Footer from "@/components/sections/Footer";
import { FAQS, PRODUCTS, PRESS } from "@/lib/content";
import { getSortedPosts } from "@/lib/blog";
import { getVideos, getExternalPosts, type FeedItem } from "@/lib/feed";
import { getGalleryImages } from "@/lib/gallery";

export const revalidate = 3600;

export default async function Home() {
  const [videos, external] = await Promise.all([
    getVideos(6),
    getExternalPosts(6),
  ]);

  const local: FeedItem[] = getSortedPosts().map((p) => ({
    id: `site-${p.slug}`,
    kind: "post",
    platform: "kashaniqbal.com",
    title: p.title,
    url: `/writing/${p.slug}`,
    date: p.date,
    excerpt: p.excerpt,
  }));
  const posts = [...local, ...external].sort((a, b) =>
    (b.date ?? "").localeCompare(a.date ?? "")
  );

  return (
    <>
      <Navbar />
      <main className="relative bg-bg">
        <Hero latestVideo={videos[0]} />
        <Latest videos={videos} posts={posts} />
        <PressStrip />
        <WorkPreview />
        <AboutTeaser />
        <section className="relative bg-bg pb-24 sm:pb-32">
          <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16">
            <NewsletterCard source="home" />
          </div>
        </section>
        <FollowBand />
        <BookCTA />
      </main>
      <Footer />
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
    {
      "@type": "ItemList",
      name: "Digital products by Kashan Iqbal",
      itemListElement: PRODUCTS.map((product, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: product.name,
          description: product.line,
          category: product.kind,
          offers: {
            "@type": "Offer",
            price: product.price.replace("$", ""),
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
        },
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

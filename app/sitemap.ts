import type { MetadataRoute } from "next";
import { getGalleryImages } from "@/lib/gallery";
import { getSortedPosts } from "@/lib/blog";
import { SERVICES } from "@/lib/services";
import { CASE_STUDIES } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const galleryImages = getGalleryImages().map(
    (img) => `https://kashaniqbal.com${img.src}`
  );

  const posts = getSortedPosts().map((post) => ({
    url: `https://kashaniqbal.com/writing/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const servicePages = SERVICES.map((s) => ({
    url: `https://kashaniqbal.com/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const caseStudies = CASE_STUDIES.map((c) => ({
    url: `https://kashaniqbal.com/work/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...servicePages,
    ...caseStudies,
    {
      url: "https://kashaniqbal.com/start",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://kashaniqbal.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        "https://kashaniqbal.com/portrait.png",
        ...galleryImages,
      ],
    },
    {
      url: "https://kashaniqbal.com/about",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://kashaniqbal.com/services",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://kashaniqbal.com/projects",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://kashaniqbal.com/watch",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: "https://kashaniqbal.com/demo",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://kashaniqbal.com/writing",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://kashaniqbal.com/contact",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...posts,
  ];
}

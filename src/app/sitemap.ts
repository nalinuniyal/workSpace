import type { MetadataRoute } from "next";
import { AREAS } from "@/lib/constants/areas";
import { BLOG_POSTS } from "@/lib/constants/blog";
import { SITE } from "@/lib/constants/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/workspace-solutions",
    "/areas",
    "/about",
    "/contact",
    "/blog",
    "/get-quote",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const areaRoutes = AREAS.map((area) => ({
    url: `${SITE.url}/areas/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...areaRoutes, ...blogRoutes];
}

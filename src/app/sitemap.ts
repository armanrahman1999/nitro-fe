import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/shop", "/about", "/gallery", "/contact"];
  const editions = products.map(({ id }) => `/gallery/${id}`);
  return [...pages, ...editions].map((path) => ({ url: new URL(path, siteUrl).href }));
}

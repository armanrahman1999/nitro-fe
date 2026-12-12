import type { Metadata } from "next";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = new URL(
  process.env.SITE_URL?.trim() || (productionHost ? `https://${productionHost}` : "http://localhost:3000"),
);

export function pageMetadata(path: string, title: string, description: string, image = "/hero/Can.png"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "NITRO",
      url: path,
      title,
      description,
      images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

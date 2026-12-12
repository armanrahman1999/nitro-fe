import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { findEdition, products } from "@/lib/products";
import { pageMetadata } from "@/lib/site";
import { ArtworkInspector } from "./_components/artwork-inspector";
import styles from "./_components/inspector.module.css";

export function generateStaticParams() {
  return products.map(({ id }) => ({ edition: id }));
}

export async function generateMetadata({ params }: PageProps<"/gallery/[edition]">): Promise<Metadata> {
  const product = findEdition((await params).edition);
  if (!product) return { title: "Gallery", robots: { index: false } };
  return pageMetadata(`/gallery/${product.id}`, `${product.name} artwork`, product.artwork, product.image);
}

export default async function EditionPage({ params }: PageProps<"/gallery/[edition]">) {
  const product = findEdition((await params).edition);
  if (!product) notFound();

  return (
    <div className={styles.page}>
      <Link href="/gallery" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> All artwork</Link>
      <ArtworkInspector product={product} />
    </div>
  );
}

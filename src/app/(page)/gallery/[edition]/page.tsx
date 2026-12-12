import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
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

export default function EditionPage({ params }: PageProps<"/gallery/[edition]">) {
  return (
    <div className={styles.page}>
      <Link href="/gallery" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> All artwork</Link>
      <Suspense fallback={
        <div className={styles.workspace}>
          <div className={styles.stage} aria-hidden="true" />
          <p className={styles.details} role="status">Loading artwork…</p>
        </div>
      }>
        <EditionArtwork params={params} />
      </Suspense>
    </div>
  );
}

async function EditionArtwork({ params }: Pick<PageProps<"/gallery/[edition]">, "params">) {
  const product = findEdition((await params).edition);
  if (!product) notFound();
  return <ArtworkInspector product={product} />;
}

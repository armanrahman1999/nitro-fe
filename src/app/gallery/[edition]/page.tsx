import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { findEdition, products } from "@/lib/products";
import { ArtworkInspector } from "./artwork-inspector";
import styles from "./inspector.module.css";

export function generateStaticParams() {
  return products.map(({ id }) => ({ edition: id }));
}

export async function generateMetadata({ params }: PageProps<"/gallery/[edition]">): Promise<Metadata> {
  const product = findEdition((await params).edition);
  return { title: product ? `${product.name} artwork` : "Gallery" };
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

async function EditionArtwork({ params }: PageProps<"/gallery/[edition]">) {
  const product = findEdition((await params).edition);
  if (!product) notFound();
  return <ArtworkInspector product={product} />;
}

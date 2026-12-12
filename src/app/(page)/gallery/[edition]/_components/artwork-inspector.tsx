"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Scan, ZoomIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { products, type Product } from "@/lib/products";
import styles from "./inspector.module.css";

export function ArtworkInspector({ product }: { product: Product }) {
  const [detail, setDetail] = useState(false);

  return (
    <div className={styles.workspace} style={{ "--ink": product.accent } as CSSProperties}>
      <figure className={styles.stage} data-detail={detail}>
        <Image src={product.image} alt={detail ? `Lightning bolt detail on ${product.name}` : `${product.name} can`}
          fill sizes="(max-width: 767px) 340px, 540px" className={styles.can} preload />
        <div className={styles.tools} role="group" aria-label="Artwork view">
          <Button type="button" variant="ghost" size="sm" aria-pressed={!detail} onClick={() => setDetail(false)}>
            <Scan aria-hidden="true" />Full can
          </Button>
          <Button type="button" variant="ghost" size="sm" aria-pressed={detail} onClick={() => setDetail(true)}>
            <ZoomIn aria-hidden="true" />Bolt detail
          </Button>
        </div>
      </figure>
      <div className={styles.details}>
        <h1 className={styles.title}>
          <span className="nitro-mark">NITRO</span>{" "}{product.name.replace("Nitro ", "")}
        </h1>
        <p className={styles.description}>{product.artwork}</p>
        <nav aria-label="Choose an edition" className={styles.editions}>
          {products.map((edition) => (
            <Link key={edition.id} href={`/gallery/${edition.id}`} scroll={false}
              aria-label={edition.name} aria-current={product.id === edition.id ? "page" : undefined}>
              <span aria-hidden="true" style={{ backgroundColor: edition.accent }} />
              {edition.name.replace("Nitro ", "")}
            </Link>
          ))}
        </nav>
        <div className={styles.purchase}>
          <p>{product.attribute}<strong>${product.cost.toFixed(2)} <small>per can</small></strong></p>
          <Button asChild><Link href={`/shop?edition=${product.id}`}>Shop this can <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </div>
    </div>
  );
}

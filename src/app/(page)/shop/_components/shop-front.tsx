"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { RevealGroup } from "@/components/reveal-group";
import { useCart } from "@/components/cart-provider";
import { findEdition, products, type Product } from "@/lib/products";
import styles from "./shop-front.module.css";

export function ShopFront() {
  const params = useSearchParams();
  return <ShopShowcase selectedProduct={findEdition(params.get("edition") ?? "") ?? products[2]} />;
}

export function ShopShowcase({ selectedProduct }: { selectedProduct: Product }) {
  const { addToCart, setCartOpen } = useCart();

  function buySelectedProduct() {
    addToCart(selectedProduct);
    setCartOpen(true);
  }

  return (
    <RevealGroup className={styles.page}>
      <section className={styles.hero} aria-labelledby="shop-title">
        <div className={styles.heroInner}>
          <div className={styles.intro}>
            <h1 id="shop-title" className={styles.title} data-reveal>
              <span>Pick your</span>
              <span className="nitro-mark">NITRO</span>
            </h1>
            <p className={styles.description} data-reveal>
              Shop five cans of zero-sugar NITRO energy drink.
            </p>
          </div>

          <figure className={styles.visual} data-reveal>
            <div className={styles.canStage}>
              <Image
                key={selectedProduct.name}
                src={selectedProduct.image}
                alt={`${selectedProduct.name} energy drink can`}
                fill
                sizes="(max-width: 767px) 90vw, (max-width: 1440px) 42vw, 600px"
                preload
                className={styles.featuredCan}
              />
            </div>
          </figure>

          <div className={styles.productDetails} aria-live="polite" aria-atomic="true">
            <div className={styles.selectedProduct}>
              <h2 className={styles.productName} data-reveal>{selectedProduct.name}</h2>
              <p className={styles.attribute} data-reveal>{selectedProduct.attribute}</p>
              <p className="mt-3 max-w-[32ch]">{selectedProduct.artwork}</p>
              <p className={styles.price} data-reveal>{selectedProduct.cost.toFixed(2)} $</p>
            </div>
            <div className={styles.actions} data-reveal>
              <a className={styles.primaryAction} href="#lineup">
                Choose a can
              </a>
              <button
                className={styles.buyButton}
                type="button"
                onClick={buySelectedProduct}
              >
                Add to cart
              </button>
              <p className={styles.buyStatus}>
                Adds this can to your cart.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="lineup" className={styles.lineup} aria-labelledby="lineup-title">
        <div className={styles.lineupInner}>
          <div className={styles.lineupHeading}>
            <h2 id="lineup-title" className={styles.lineupTitle} data-reveal>Choose your can</h2>
            <p>Select a can to preview it.</p>
          </div>
          <ul className={styles.productList}>
            {products.map((product) => (
              <li key={product.name} className={styles.productItem}>
                <Link
                  href={`/shop?edition=${product.id}#shop-title`}
                  className={`${styles.productChoice} ${styles[product.size]}`}
                  data-reveal
                  aria-label={`${product.name}, ${product.attribute}, ${product.cost.toFixed(2)} dollars`}
                  aria-current={selectedProduct.id === product.id ? "true" : undefined}
                >
                  <span className={styles.choiceImage}>
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 42vw, 18vw"
                      loading="lazy"
                      className={styles.choiceCan}
                    />
                  </span>
                  <span className={styles.choiceName}>{product.name}</span>
                  <span className={styles.choicePrice}>{product.cost.toFixed(2)} $</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </RevealGroup>
  );
}

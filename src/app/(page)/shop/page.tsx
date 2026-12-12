import { RevealGroup } from "@/components/ui/reveal-group";
import { pageMetadata } from "@/lib/site";
import { Suspense } from "react";
import { ShopFront, ShopShowcase } from "./_components/shop-front";
import { MixBuilder } from "./_components/mix-builder";
import { products } from "@/lib/products";

export const metadata = pageMetadata(
  "/shop",
  "Shop the NITRO Lineup",
  "Compare single-can prices for NITRO CNG, Red, Green, Sky and Blue. Build a mixed selection and review your total.",
);

export default function ShopPage() {
  const mixedTotal = products.reduce((sum, product) => sum + Math.round(product.cost * 100), 0) / 100;
  return (
    <>
      <Suspense fallback={<ShopShowcase selectedProduct={products[2]} />}><ShopFront /></Suspense>
      <section id="compare" aria-labelledby="compare-title" className="bg-elevated">
        <RevealGroup className="container-nitro section-y grid gap-8 md:grid-cols-2 md:gap-16">
          <div>
            <h2 data-reveal="press" id="compare-title" className="text-h2">Build your mix</h2>
            <p className="mt-4 max-w-md">Choose a quantity for each edition to build your cart. One of every can comes to <strong>${mixedTotal.toFixed(2)}</strong>.</p>
          </div>
          <MixBuilder />
        </RevealGroup>
      </section>
    </>
  );
}

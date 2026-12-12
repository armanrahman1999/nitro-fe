import { RevealGroup } from "@/components/reveal-group";
import type { Metadata } from "next";
import { ShopFront } from "./_components/shop-front";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Explore the NITRO energy drink lineup.",
};

export default function ShopPage() {
  const mixedTotal = products.reduce((sum, product) => sum + Math.round(product.cost * 100), 0) / 100;
  return (
    <RevealGroup>
      <ShopFront />
      <section id="compare" aria-labelledby="compare-title" className="bg-elevated">
        <div className="container-nitro section-y grid gap-8 md:grid-cols-2 md:gap-16">
          <div>
            <h2 data-reveal="press" id="compare-title" className="text-h2">Compare the cans</h2>
            <p className="mt-4 max-w-md">Planning a mixed selection? One of each design comes to <strong>${mixedTotal.toFixed(2)}</strong> at the individual can prices shown here.</p>
            <a href="#lineup" className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline">Choose your first can</a>
          </div>
          <table className="w-full self-start text-left tabular-nums">
            <caption className="sr-only">Current NITRO prices per can</caption>
            <thead><tr className="border-b border-line"><th scope="col" className="pb-3">Edition</th><th scope="col" className="pb-3 text-right">Per can</th></tr></thead>
            <tbody data-stagger>{products.map((product) => (
              <tr data-reveal="lift" className="border-b border-line" key={product.name}>
                <th scope="row" className="py-3 font-normal">{product.name}</th>
                <td className="text-right">${product.cost.toFixed(2)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </RevealGroup>
  );
}

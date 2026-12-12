"use client";

import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";

export function MixBuilder() {
  const { items, itemCount, total, addToCart, decreaseQuantity, setCartOpen } = useCart();
  return (
    <div>
      <table className="w-full text-left tabular-nums">
        <caption className="sr-only">Compare editions and adjust the quantities in your cart</caption>
        <thead><tr className="border-b border-line text-sm text-muted-foreground">
          <th scope="col" className="pb-3">Edition</th>
          <th scope="col" className="pb-3">Per can</th>
          <th scope="col" className="pb-3 text-right">Quantity</th>
        </tr></thead>
        <tbody data-stagger>{products.map((product) => {
          const quantity = items.find((item) => item.product.id === product.id)?.quantity ?? 0;
          return (
            <tr data-reveal="lift" key={product.id} className="border-b border-line">
              <th scope="row" className="py-3 font-medium">{product.name}</th>
              <td>${product.cost.toFixed(2)}</td>
              <td>
                <QuantityStepper
                  value={quantity}
                  decreaseLabel={`Remove one ${product.name} from mix`}
                  increaseLabel={`Add one ${product.name} to mix`}
                  onDecrease={() => decreaseQuantity(product.name)}
                  onIncrease={() => addToCart(product)}
                />
              </td>
            </tr>
          );
        })}</tbody>
      </table>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" aria-atomic="true" className="tabular-nums">
          {itemCount} {itemCount === 1 ? "can" : "cans"} <span aria-hidden="true">·</span> <strong>${total.toFixed(2)}</strong>
        </p>
        <Button disabled={!itemCount} onClick={() => setCartOpen(true)}>Review cart</Button>
      </div>
    </div>
  );
}

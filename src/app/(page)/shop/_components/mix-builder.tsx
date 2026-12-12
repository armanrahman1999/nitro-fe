"use client";

import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import { formatPrice, products } from "@/lib/products";

export function MixBuilder() {
  const { items, itemCount, total, addToCart, decreaseQuantity, isCartOpen, setCartOpen } = useCart();

  return (
    <div className="min-w-0">
      <table className="w-full text-left tabular-nums">
        <caption className="sr-only">Compare editions and adjust the quantities in your cart</caption>
        <thead>
          <tr className="border-b border-line text-sm text-muted-foreground">
            <th scope="col" className="pb-3">Edition</th>
            <th scope="col" className="pb-3">Per can</th>
            <th scope="col" className="w-[6.75rem] pb-3 text-center">Quantity</th>
          </tr>
        </thead>
        <tbody data-stagger>
          {products.map((product) => {
            const quantity = items.find((item) => item.product.id === product.id)?.quantity ?? 0;
            return (
              <tr data-reveal="lift" key={product.id} className="border-b border-line">
                <th scope="row" className="pr-1 font-medium">
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="size-2.5 shrink-0 rounded-full max-[23rem]:hidden"
                      style={{ backgroundColor: product.accent }}
                    />
                    {product.name}
                  </span>
                </th>
                <td className="pr-2">{formatPrice(product.cost)}</td>
                <td className="py-2">
                  <div className="bg-background ring-1 ring-line">
                    <QuantityStepper
                      value={quantity}
                      decreaseLabel={`Remove one ${product.name} from mix`}
                      increaseLabel={`Add one ${product.name} to mix`}
                      onDecrease={() => decreaseQuantity(product.name)}
                      onIncrease={() => addToCart(product)}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p aria-live={isCartOpen ? "off" : "polite"} aria-atomic="true" className="grid tabular-nums">
          <span className="text-sm text-muted-foreground">
            {itemCount} {itemCount === 1 ? "can" : "cans"} in cart
          </span>
          <strong className="text-xl">{formatPrice(total)}</strong>
        </p>
        <Button disabled={!itemCount} aria-haspopup="dialog" onClick={() => setCartOpen(true)}>
          Review cart
        </Button>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useCart } from "@/components/cart/cart-provider";

export function CartPopover() {
  const [receipt, setReceipt] = useState<string | null>(null);
  const {
    items,
    itemCount,
    total,
    isCartOpen,
    setCartOpen,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  if (!itemCount && !isCartOpen) return null;

  return (
    <Popover open={isCartOpen} onOpenChange={(open) => {
      if (!open) setReceipt(null);
      setCartOpen(open);
    }}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="relative"
          aria-label={`Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
        >
          <ShoppingBag aria-hidden="true" className="size-5" />
          <span
            key={itemCount}
            aria-hidden="true"
            className="absolute -right-1 -top-1 grid size-5 place-items-center bg-primary text-[13px] font-semibold text-on-primary motion-safe:animate-in motion-safe:zoom-in-75"
          >
            {itemCount}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label="Shopping cart"
        align="end"
        collisionPadding={16}
        className="max-h-[var(--radix-popover-content-available-height)] w-[min(25rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">{receipt ? "Demo order complete" : "Your cart"}</h2>
          <PopoverClose asChild>
            <Button variant="ghost" size="icon-xs" aria-label="Close cart">
              <X aria-hidden="true" />
            </Button>
          </PopoverClose>
        </div>

        {items.length === 0 ? (
          <div className="grid gap-4">
            <p role="status">{receipt ?? "Your cart is empty."}</p>
            <PopoverClose asChild>
              <Button asChild>
                <Link href="/shop">Browse the lineup</Link>
              </Button>
            </PopoverClose>
          </div>
        ) : (
          <>
            <ul className="grid gap-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.name}
                  className="flex items-center gap-3"
                >
                  <div className="relative size-10 shrink-0 bg-surface max-[23rem]:hidden sm:size-14">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {product.cost.toFixed(2)} $ each
                    </p>
                  </div>
                  <QuantityStepper
                    value={quantity}
                    decreaseLabel={`Remove one ${product.name}`}
                    increaseLabel={`Add one ${product.name}`}
                    onDecrease={() => decreaseQuantity(product.name)}
                    onIncrease={() => increaseQuantity(product.name)}
                  />
                </li>
              ))}
            </ul>

            <div className="mt-5 flex justify-between bg-surface p-3 text-lg font-semibold">
              <span>Total</span>
              <span>{total.toFixed(2)} $</span>
            </div>
            <Button
              className="mt-4 w-full"
              type="button"
              onClick={() => {
                setReceipt(`${itemCount} ${itemCount === 1 ? "can" : "cans"} · $${total.toFixed(2)}. This was a demo. No payment or delivery was requested.`);
                clearCart();
              }}
              aria-describedby="checkout-status"
            >
              Confirm demo order
            </Button>
            <p id="checkout-status" className="mt-3 text-sm text-muted-foreground">
              Practice checkout. No payment or delivery.
            </p>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

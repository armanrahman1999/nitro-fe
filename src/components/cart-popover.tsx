"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { Popover } from "radix-ui";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";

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
    <Popover.Root open={isCartOpen} onOpenChange={(open) => {
      if (!open) setReceipt(null);
      setCartOpen(open);
    }}>
      <Popover.Trigger asChild>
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
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label="Shopping cart"
          align="end"
          sideOffset={8}
          collisionPadding={16}
          className="z-50 max-h-[var(--radix-popover-content-available-height)] w-[min(25rem,calc(100vw-2rem))] origin-[var(--radix-popover-content-transform-origin)] overflow-y-auto overscroll-contain border bg-popover p-4 text-popover-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">{receipt ? "Demo order complete" : "Your cart"}</h2>
            <Popover.Close asChild>
              <Button variant="ghost" size="icon-xs" aria-label="Close cart">
                <X aria-hidden="true" />
              </Button>
            </Popover.Close>
          </div>

          {items.length === 0 ? (
            <div className="grid gap-4">
              <p role="status">{receipt ?? "Your cart is empty."}</p>
              <Popover.Close asChild>
                <Link
                  href="/shop"
                  className="inline-flex min-h-11 items-center justify-center bg-primary px-4 font-semibold text-on-primary transition-colors hover:bg-primary-hover"
                >
                  Browse the lineup
                </Link>
              </Popover.Close>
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
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`Remove one ${product.name}`}
                        onClick={() => decreaseQuantity(product.name)}
                      >
                        <Minus aria-hidden="true" />
                      </Button>
                      <span className="min-w-6 text-center" aria-label={`Quantity ${quantity}`}>
                        {quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`Add one ${product.name}`}
                        onClick={() => increaseQuantity(product.name)}
                      >
                        <Plus aria-hidden="true" />
                      </Button>
                    </div>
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
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useCart } from "@/components/cart/cart-provider";
import { formatPrice } from "@/lib/products";

export function CartPopover() {
  const [receipt, setReceipt] = useState<string | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const {
    items,
    itemCount,
    total,
    isCartOpen,
    setCartOpen,
    addToCart,
    decreaseQuantity,
    clearCart,
  } = useCart();

  if (!itemCount && !isCartOpen) return null;

  const count = `${itemCount} ${itemCount === 1 ? "can" : "cans"}`;

  function confirmDemoOrder() {
    setReceipt(`${count} · ${formatPrice(total)}. No payment or delivery was requested.`);
    closeButton.current?.focus();
    clearCart();
  }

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
            className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center bg-primary px-1 text-[13px] font-semibold text-on-primary tabular-nums motion-safe:animate-in motion-safe:zoom-in-75"
          >
            {itemCount}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label="Shopping cart"
        align="end"
        collisionPadding={16}
        onOpenAutoFocus={() => {
          opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        }}
        onCloseAutoFocus={(event) => {
          // The Shop buttons can open the cart without using the header trigger.
          const target = opener.current;
          if (document.activeElement === document.body && target?.isConnected && !target.matches("body, :disabled")) {
            event.preventDefault();
            target.focus({ preventScroll: true });
          }
        }}
        className="max-h-[var(--radix-popover-content-available-height)] w-[min(25rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain shadow-xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
          <h2 className="text-2xl leading-tight">{receipt ? "Demo order complete" : "Your cart"}</h2>
          <PopoverClose asChild>
            <Button ref={closeButton} variant="ghost" size="icon-sm" aria-label="Close cart">
              <X aria-hidden="true" />
            </Button>
          </PopoverClose>
        </div>

        {items.length === 0 ? (
          <div className="grid gap-5 pt-5">
            <p role="status" className="tabular-nums">{receipt ?? "Your cart is empty."}</p>
            <PopoverClose asChild>
              <Button asChild>
                <Link href="/shop#lineup">Browse the lineup</Link>
              </Button>
            </PopoverClose>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-line">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.name}
                  className="flex items-center gap-3 py-3"
                >
                  <div className="relative h-16 w-11 shrink-0 bg-surface max-[23rem]:hidden">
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
                    <p className="text-sm text-muted-foreground tabular-nums">
                      {formatPrice(product.cost)} each
                    </p>
                  </div>
                  <div className="bg-background ring-1 ring-line">
                    <QuantityStepper
                      value={quantity}
                      decreaseLabel={`Remove one ${product.name}`}
                      increaseLabel={`Add one ${product.name}`}
                      onDecrease={() => {
                        if (quantity === 1) closeButton.current?.focus();
                        decreaseQuantity(product.name);
                      }}
                      onIncrease={() => addToCart(product)}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <div role="status" aria-atomic="true" className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-4 tabular-nums">
              <span className="font-semibold">Total <span className="font-normal text-muted-foreground">({count})</span></span>
              <strong className="text-xl">{formatPrice(total)}</strong>
            </div>
            <Button
              className="w-full"
              type="button"
              onClick={confirmDemoOrder}
              aria-describedby="checkout-status"
            >
              Confirm demo order
            </Button>
            <p id="checkout-status" className="mt-3 text-center text-sm text-muted-foreground">
              No payment or delivery.
            </p>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

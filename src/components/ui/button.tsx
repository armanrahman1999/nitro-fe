import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent",
    "cursor-pointer text-sm font-semibold whitespace-nowrap select-none transition-colors duration-150",
    "motion-safe:active:not-aria-[haspopup]:translate-y-px disabled:cursor-not-allowed disabled:opacity-40",
    "aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:not-disabled:bg-secondary",
        secondary: "bg-secondary text-secondary-foreground hover:not-disabled:bg-primary",
        muted: "bg-surface text-foreground hover:not-disabled:bg-secondary hover:not-disabled:text-secondary-foreground",
        outline: "border-input text-foreground hover:border-primary hover:text-primary",
        ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted",
        destructive: "border-destructive text-destructive hover:bg-destructive hover:text-background",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-12 px-6 py-3",
        cta: "min-h-12 rounded-none px-5 py-3 text-base font-bold transition-[background-color,color,translate] motion-safe:hover:-translate-y-0.5",
        xs: "min-h-11 px-3 text-xs",
        sm: "min-h-11 px-4",
        lg: "min-h-14 px-8 text-base",
        icon: "size-12",
        "icon-xs": "size-11 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-11",
        "icon-lg": "size-14 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };

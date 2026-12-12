import type * as React from "react";
import { cn } from "@/lib/utils";
import { formControl } from "./form-control";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(formControl, "file:border-0 file:bg-transparent file:text-foreground", className)}
      {...props}
    />
  );
}

export { Input };

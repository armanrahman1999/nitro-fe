import type * as React from "react";
import { cn } from "@/lib/utils";
import { formControl } from "./form-control";
import { ChevronDownIcon } from "lucide-react";

function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <span className="relative block min-w-0" data-slot="native-select-wrapper">
      <select
        data-slot="native-select"
        className={cn(formControl, "appearance-none pr-10", className)}
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </span>
  );
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

export { NativeSelect, NativeSelectOption };

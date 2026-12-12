import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type QuantityStepperProps = {
  value: number;
  decreaseLabel: string;
  increaseLabel: string;
  onDecrease: () => void;
  onIncrease: () => void;
};

export function QuantityStepper({
  value,
  decreaseLabel,
  increaseLabel,
  onDecrease,
  onIncrease,
}: QuantityStepperProps) {
  return (
    <div className="flex items-center justify-end tabular-nums">
      <Button type="button" variant="ghost" size="icon-xs" disabled={value === 0}
        aria-label={decreaseLabel} onClick={onDecrease}>
        <Minus aria-hidden="true" />
      </Button>
      <span className="min-w-5 text-center">{value}</span>
      <Button type="button" variant="ghost" size="icon-xs"
        aria-label={increaseLabel} onClick={onIncrease}>
        <Plus aria-hidden="true" />
      </Button>
    </div>
  );
}

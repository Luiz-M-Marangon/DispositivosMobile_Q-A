import { cn } from "@/lib/utils";

interface ConsistencySquareProps {
  isCompleted: boolean;
  isStarted: boolean;
  isHighlighted?: boolean;
  className?: string;
}

export function ConsistencySquare({
  isCompleted,
  isStarted,
  isHighlighted = false,
  className,
}: ConsistencySquareProps) {
  return (
    <div
      className={cn(
        "size-5 rounded-md border border-border",
        isStarted && "border-transparent bg-primary-soft",
        isCompleted && "border-transparent bg-primary",
        isHighlighted &&
          !isStarted &&
          !isCompleted &&
          "border-[1.6px] border-primary",
        className,
      )}
    />
  );
}

import Image from "next/image";
import { cn } from "@/lib/utils";

interface StreakBadgeProps {
  workoutStreak: number;
  className?: string;
}

export function StreakBadge({ workoutStreak, className }: StreakBadgeProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 self-stretch rounded-xl bg-streak/8 px-5 py-2",
        className,
      )}
    >
      <Image src="/images/fire-icon.svg" alt="" width={15.4979} height={20} />
      <span className="text-base leading-[1.15] font-semibold text-foreground">
        {workoutStreak}
      </span>
    </div>
  );
}

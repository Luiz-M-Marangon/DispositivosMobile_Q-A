import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { GetWorkoutDay200WeekDay } from "../_lib/api/fetch-generated";
import { WEEK_DAY_LABELS } from "../_lib/week-day";

interface WeekDayBadgeProps {
  weekDay: GetWorkoutDay200WeekDay;
  className?: string;
}

export function WeekDayBadge({ weekDay, className }: WeekDayBadgeProps) {
  return (
    <Badge
      className={cn(
        "gap-1 rounded-full bg-background/16 px-2.5 py-[5px] text-xs leading-none font-semibold text-background uppercase backdrop-blur-[4px] [&>svg]:size-3.5",
        className,
      )}
    >
      <Calendar />
      {WEEK_DAY_LABELS[weekDay]}
    </Badge>
  );
}

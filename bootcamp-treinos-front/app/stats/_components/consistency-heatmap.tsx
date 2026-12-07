import { ConsistencySquare } from "@/app/_components/consistency-square";
import { GetStats200ConsistencyByDay } from "@/app/_lib/api/fetch-generated";
import { cn } from "@/lib/utils";
import { buildHeatmapWeeks } from "../_lib/build-heatmap-weeks";

interface ConsistencyHeatmapProps {
  consistencyByDay: GetStats200ConsistencyByDay;
  from: string;
  to: string;
}

export function ConsistencyHeatmap({
  consistencyByDay,
  from,
  to,
}: ConsistencyHeatmapProps) {
  const weeks = buildHeatmapWeeks(from, to);

  return (
    <div className="flex w-full gap-1 rounded-xl border border-border p-5">
      {weeks.map((week) => (
        <div key={week.days[0].date} className="flex flex-1 flex-col gap-1">
          <span className="h-[17px] overflow-visible text-xs leading-[1.4] whitespace-nowrap text-muted-foreground">
            {week.monthLabel}
          </span>
          {week.days.map((day) => {
            const consistency = consistencyByDay[day.date];

            return (
              <ConsistencySquare
                key={day.date}
                isCompleted={consistency?.workoutDayCompleted ?? false}
                isStarted={consistency?.workoutDayStarted ?? false}
                className={cn(
                  "aspect-square size-auto w-full max-w-5",
                  !day.isInRange && "invisible",
                  day.isFuture && "border-transparent bg-secondary",
                )}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

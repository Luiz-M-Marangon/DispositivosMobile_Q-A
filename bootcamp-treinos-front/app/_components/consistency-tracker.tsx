import dayjs from "dayjs";
import { GetHomeData200ConsistencyByDay } from "../_lib/api/fetch-generated";
import { WEEK_DAY_INITIALS } from "../_lib/week-day";
import { ConsistencySquare } from "./consistency-square";

interface ConsistencyTrackerProps {
  consistencyByDay: GetHomeData200ConsistencyByDay;
  today: string;
}

export function ConsistencyTracker({
  consistencyByDay,
  today,
}: ConsistencyTrackerProps) {
  const days = Object.entries(consistencyByDay).sort(([dateA], [dateB]) =>
    dateA.localeCompare(dateB),
  );

  return (
    <div className="flex flex-1 items-center justify-between rounded-xl border border-border p-5">
      {days.map(([date, consistency]) => (
        <div key={date} className="flex flex-col items-center gap-1.5">
          <ConsistencySquare
            isCompleted={consistency.workoutDayCompleted}
            isStarted={consistency.workoutDayStarted}
            isHighlighted={date === today}
          />
          <span className="text-xs leading-[1.4] text-muted-foreground">
            {WEEK_DAY_INITIALS[dayjs(date).day()]}
          </span>
        </div>
      ))}
    </div>
  );
}

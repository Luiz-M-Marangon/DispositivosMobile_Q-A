import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/pt-br";

export interface HeatmapDay {
  date: string;
  isInRange: boolean;
  isFuture: boolean;
}

export interface HeatmapWeek {
  monthLabel?: string;
  days: HeatmapDay[];
}

const formatMonthLabel = (date: Dayjs) => {
  const label = date.locale("pt-br").format("MMM");
  return label.charAt(0).toUpperCase() + label.slice(1);
};

export function buildHeatmapWeeks(from: string, to: string) {
  const rangeStart = dayjs(from);
  const rangeEnd = dayjs(to);
  const today = dayjs();
  const weeks: HeatmapWeek[] = [];

  for (
    let weekStart = rangeStart.startOf("week");
    !weekStart.isAfter(rangeEnd);
    weekStart = weekStart.add(1, "week")
  ) {
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = weekStart.add(index, "day");
      return {
        date: date.format("YYYY-MM-DD"),
        isInRange: !date.isBefore(rangeStart) && !date.isAfter(rangeEnd),
        isFuture: date.isAfter(today, "day"),
      };
    });
    const firstDayOfMonth = days.find(
      (day) => day.isInRange && dayjs(day.date).date() === 1,
    );

    weeks.push({
      monthLabel: firstDayOfMonth
        ? formatMonthLabel(dayjs(firstDayOfMonth.date))
        : undefined,
      days,
    });
  }

  return weeks;
}

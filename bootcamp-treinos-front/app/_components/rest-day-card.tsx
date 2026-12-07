import Link from "next/link";
import { Zap } from "lucide-react";
import { GetWorkoutDay200WeekDay } from "../_lib/api/fetch-generated";
import { WeekDayBadge } from "./week-day-badge";

interface RestDayCardProps {
  weekDay: GetWorkoutDay200WeekDay;
  href?: string;
}

export function RestDayCard({ weekDay, href }: RestDayCardProps) {
  const content = (
    <div className="flex h-[110px] w-full flex-col items-start justify-between rounded-xl bg-secondary p-5">
      <WeekDayBadge
        weekDay={weekDay}
        className="bg-foreground/8 text-foreground"
      />
      <div className="flex items-center gap-2">
        <Zap className="size-5 fill-primary text-primary" />
        <h3 className="text-2xl leading-[1.05] font-semibold text-foreground">
          Descanso
        </h3>
      </div>
    </div>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="w-full">
      {content}
    </Link>
  );
}

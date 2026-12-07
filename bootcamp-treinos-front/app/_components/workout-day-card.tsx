import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { GetWorkoutDay200WeekDay } from "../_lib/api/fetch-generated";
import { WeekDayBadge } from "./week-day-badge";
import { WorkoutDayMeta } from "./workout-day-meta";

export interface WorkoutDayCardData {
  name: string;
  weekDay: GetWorkoutDay200WeekDay;
  estimatedDurationInSeconds: number;
  exercisesCount: number;
  coverImageUrl?: string;
}

interface WorkoutDayCardProps {
  workoutDay: WorkoutDayCardData;
  href?: string;
  action?: ReactNode;
}

export function WorkoutDayCard({
  workoutDay,
  href,
  action,
}: WorkoutDayCardProps) {
  const content = (
    <div className="relative flex h-[200px] w-full flex-col items-start justify-between overflow-hidden rounded-xl bg-foreground p-5">
      {workoutDay.coverImageUrl && (
        <Image
          src={workoutDay.coverImageUrl}
          alt={workoutDay.name}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
      )}
      <WeekDayBadge weekDay={workoutDay.weekDay} className="relative" />
      <div className="relative flex w-full items-end justify-between">
        <div className="flex flex-col items-start gap-2">
          <h3 className="text-2xl leading-[1.05] font-semibold text-background">
            {workoutDay.name}
          </h3>
          <WorkoutDayMeta
            estimatedDurationInSeconds={workoutDay.estimatedDurationInSeconds}
            exercisesCount={workoutDay.exercisesCount}
          />
        </div>
        {action}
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

import { Dumbbell, Timer } from "lucide-react";
import { formatDurationInMinutes } from "../_lib/format-duration";

interface WorkoutDayMetaProps {
  estimatedDurationInSeconds: number;
  exercisesCount: number;
}

export function WorkoutDayMeta({
  estimatedDurationInSeconds,
  exercisesCount,
}: WorkoutDayMetaProps) {
  return (
    <div className="flex items-start gap-2 text-xs leading-[1.4] text-background/70">
      <span className="flex items-center gap-1">
        <Timer className="size-3.5 text-background" />
        {formatDurationInMinutes(estimatedDurationInSeconds)}
      </span>
      <span className="flex items-center gap-1">
        <Dumbbell className="size-3.5 text-background" />
        {exercisesCount} exercícios
      </span>
    </div>
  );
}

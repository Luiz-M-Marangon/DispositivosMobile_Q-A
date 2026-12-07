import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GetWorkoutDay200ExercisesItem } from "@/app/_lib/api/fetch-generated";
import { ExerciseHelpButton } from "./exercise-help-button";

interface ExerciseCardProps {
  exercise: GetWorkoutDay200ExercisesItem;
}

const chipClassName =
  "gap-1 rounded-full bg-secondary px-2.5 py-[5px] text-xs leading-none font-semibold text-muted-foreground uppercase [&>svg]:size-3.5";

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  return (
    <div className="flex w-full flex-col gap-3 rounded-xl border border-border p-4">
      <div className="flex w-full items-center justify-between">
        <h3 className="text-base leading-[1.4] font-semibold text-foreground">
          {exercise.name}
        </h3>
        <ExerciseHelpButton exerciseName={exercise.name} />
      </div>
      <div className="flex items-start gap-1.5">
        <Badge className={chipClassName}>{exercise.sets} séries</Badge>
        <Badge className={chipClassName}>{exercise.reps} reps</Badge>
        <Badge className={chipClassName}>
          <Zap />
          {exercise.restTimeInSeconds}s
        </Badge>
      </div>
    </div>
  );
}

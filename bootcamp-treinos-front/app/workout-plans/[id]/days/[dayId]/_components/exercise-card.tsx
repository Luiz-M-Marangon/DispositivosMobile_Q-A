import { CircleQuestionMark, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GetWorkoutDay200ExercisesItem } from "@/app/_lib/api/fetch-generated";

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
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Dúvidas sobre ${exercise.name}`}
          className="size-5 text-muted-foreground [&_svg:not([class*='size-'])]:size-5"
        >
          <CircleQuestionMark />
        </Button>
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

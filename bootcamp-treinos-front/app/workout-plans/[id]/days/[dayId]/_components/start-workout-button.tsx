"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { startWorkoutAction } from "../_actions";

interface StartWorkoutButtonProps {
  workoutPlanId: string;
  workoutDayId: string;
}

export function StartWorkoutButton({
  workoutPlanId,
  workoutDayId,
}: StartWorkoutButtonProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      onClick={() =>
        startTransition(() => startWorkoutAction(workoutPlanId, workoutDayId))
      }
      className="h-auto rounded-full px-4 py-2 text-sm leading-none font-semibold"
    >
      Iniciar Treino
    </Button>
  );
}

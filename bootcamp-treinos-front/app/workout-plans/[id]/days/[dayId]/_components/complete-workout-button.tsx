"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { completeWorkoutAction } from "../_actions";

interface CompleteWorkoutButtonProps {
  workoutPlanId: string;
  workoutDayId: string;
  sessionId: string;
}

export function CompleteWorkoutButton({
  workoutPlanId,
  workoutDayId,
  sessionId,
}: CompleteWorkoutButtonProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      variant="outline"
      disabled={isPending}
      onClick={() =>
        startTransition(() =>
          completeWorkoutAction(workoutPlanId, workoutDayId, sessionId),
        )
      }
      className="h-auto w-full rounded-full border-border bg-background py-3 text-sm leading-none font-semibold text-foreground shadow-none"
    >
      Marcar como concluído
    </Button>
  );
}

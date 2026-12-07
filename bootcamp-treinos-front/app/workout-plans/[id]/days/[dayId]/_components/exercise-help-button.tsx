"use client";

import { CircleQuestionMark } from "lucide-react";
import { useChatQueryState } from "@/app/_hooks/use-chat-query-state";
import { Button } from "@/components/ui/button";

interface ExerciseHelpButtonProps {
  exerciseName: string;
}

export function ExerciseHelpButton({ exerciseName }: ExerciseHelpButtonProps) {
  const { openChat } = useChatQueryState();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={`Dúvidas sobre ${exerciseName}`}
      onClick={() =>
        openChat(`Como executar o exercício ${exerciseName} corretamente?`)
      }
      className="size-5 text-muted-foreground [&_svg:not([class*='size-'])]:size-5"
    >
      <CircleQuestionMark />
    </Button>
  );
}

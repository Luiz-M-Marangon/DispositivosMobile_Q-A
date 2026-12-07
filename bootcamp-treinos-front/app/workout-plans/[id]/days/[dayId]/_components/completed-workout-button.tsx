import { Button } from "@/components/ui/button";

export function CompletedWorkoutButton() {
  return (
    <Button
      variant="ghost"
      disabled
      className="h-auto rounded-full px-4 py-2 text-sm leading-none font-semibold text-background disabled:opacity-100"
    >
      Concluído
    </Button>
  );
}

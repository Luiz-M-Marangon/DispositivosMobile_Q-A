import { Button } from "@/components/ui/button";

const SUGGESTIONS = [
  "Monte meu plano de treino",
  "Alterar plano de treino",
  "Mudar objetivo",
  "Atualizar informações",
];

interface ChatSuggestionsProps {
  onSelect: (suggestion: string) => void;
}

export function ChatSuggestions({ onSelect }: ChatSuggestionsProps) {
  return (
    <div className="flex w-full gap-2.5 overflow-x-auto px-5 [scrollbar-width:none]">
      {SUGGESTIONS.map((suggestion) => (
        <Button
          key={suggestion}
          variant="ghost"
          onClick={() => onSelect(suggestion)}
          className="h-auto shrink-0 rounded-full bg-primary/13 px-4 py-2 text-sm leading-none font-normal text-foreground hover:bg-primary/20"
        >
          {suggestion}
        </Button>
      ))}
    </div>
  );
}

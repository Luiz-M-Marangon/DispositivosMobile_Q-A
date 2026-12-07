import { Sparkles, X } from "lucide-react";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface ChatHeaderProps {
  onClose?: () => void;
  action?: ReactNode;
}

export function ChatHeader({ onClose, action }: ChatHeaderProps) {
  return (
    <div className="flex w-full items-center justify-between border-b border-border p-5">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center rounded-full border border-primary/8 bg-primary/8 p-3">
          <Sparkles className="size-[18px] text-primary" />
        </div>
        <div className="flex flex-col items-start gap-1.5">
          <p className="text-base leading-[1.05] font-semibold text-foreground">
            Coach AI
          </p>
          <div className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-online" />
            <span className="text-xs leading-[1.15] text-primary">Online</span>
          </div>
        </div>
      </div>
      {action}
      {onClose && (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Fechar chat"
          onClick={onClose}
          className="size-6 [&_svg:not([class*='size-'])]:size-6"
        >
          <X />
        </Button>
      )}
    </div>
  );
}

"use client";

import { Sparkles } from "lucide-react";
import { useChatQueryState } from "../_hooks/use-chat-query-state";
import { Button } from "@/components/ui/button";

export function ChatOpenButton() {
  const { openChat } = useChatQueryState();

  return (
    <Button
      aria-label="Abrir chat"
      onClick={() => openChat()}
      className="size-14 rounded-full [&_svg:not([class*='size-'])]:size-6"
    >
      <Sparkles />
    </Button>
  );
}

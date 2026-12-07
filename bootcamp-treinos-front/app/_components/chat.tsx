"use client";

import { useChatQueryState } from "../_hooks/use-chat-query-state";
import { ChatPanel } from "./chat-panel";

export function Chat() {
  const { isChatOpen, initialMessage, closeChat, clearInitialMessage } =
    useChatQueryState();

  if (!isChatOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-foreground/30" onClick={closeChat} />
      <div className="absolute inset-0 flex flex-col px-4 pt-[160px] pb-4">
        <ChatPanel
          initialMessage={initialMessage}
          onInitialMessageSent={clearInitialMessage}
          onClose={closeChat}
        />
      </div>
    </div>
  );
}

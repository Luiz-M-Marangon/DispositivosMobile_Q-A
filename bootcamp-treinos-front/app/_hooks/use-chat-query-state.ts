"use client";

import { parseAsBoolean, parseAsString, useQueryStates } from "nuqs";

export function useChatQueryState() {
  const [chatQueryState, setChatQueryState] = useQueryStates({
    chatOpen: parseAsBoolean.withDefault(false),
    initialMessage: parseAsString,
  });

  const openChat = (initialMessage?: string) =>
    setChatQueryState({
      chatOpen: true,
      initialMessage: initialMessage ?? null,
    });

  const closeChat = () =>
    setChatQueryState({ chatOpen: null, initialMessage: null });

  const clearInitialMessage = () => setChatQueryState({ initialMessage: null });

  return {
    isChatOpen: chatQueryState.chatOpen,
    initialMessage: chatQueryState.initialMessage,
    openChat,
    closeChat,
    clearInitialMessage,
  };
}

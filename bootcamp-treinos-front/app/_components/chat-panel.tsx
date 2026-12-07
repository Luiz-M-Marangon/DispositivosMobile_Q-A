"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { getMessageText } from "../_lib/get-message-text";
import { ChatHeader } from "./chat-header";
import { ChatInputForm } from "./chat-input-form";
import { ChatMessage } from "./chat-message";
import { ChatSuggestions } from "./chat-suggestions";

const DEFAULT_WELCOME_MESSAGES = [
  "Olá! Sou sua IA personal. Como posso ajudar com seu treino hoje?",
];

interface ChatPanelProps {
  initialMessage?: string | null;
  onInitialMessageSent?: () => void;
  onClose?: () => void;
  headerAction?: ReactNode;
  welcomeMessages?: string[];
  hasSuggestions?: boolean;
  className?: string;
}

export function ChatPanel({
  initialMessage,
  onInitialMessageSent,
  onClose,
  headerAction,
  welcomeMessages = DEFAULT_WELCOME_MESSAGES,
  hasSuggestions = true,
  className,
}: ChatPanelProps) {
  const router = useRouter();
  const sentInitialMessageRef = useRef<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: `${process.env.NEXT_PUBLIC_API_URL}/ai`,
      credentials: "include",
    }),
    onFinish: () => router.refresh(),
  });
  const isBusy = status === "submitted" || status === "streaming";

  const handleSend = (text: string) => sendMessage({ text });

  useEffect(() => {
    if (!initialMessage || sentInitialMessageRef.current === initialMessage) {
      return;
    }
    sentInitialMessageRef.current = initialMessage;
    sendMessage({ text: initialMessage });
    onInitialMessageSent?.();
  }, [initialMessage, onInitialMessageSent, sendMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-[20px] bg-background",
        className,
      )}
    >
      <ChatHeader onClose={onClose} action={headerAction} />
      <div className="flex flex-1 flex-col overflow-y-auto pb-5">
        {welcomeMessages.map((welcomeMessage, index) => (
          <ChatMessage
            key={welcomeMessage}
            role="assistant"
            text={welcomeMessage}
            className={cn(index > 0 && "pt-3")}
          />
        ))}
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            role={message.role === "user" ? "user" : "assistant"}
            text={getMessageText(message)}
          />
        ))}
        {status === "submitted" && <ChatMessage role="assistant" text="..." />}
        {error && (
          <p className="px-5 pt-3 text-sm text-destructive">
            Não consegui responder agora. Tente novamente em instantes.
          </p>
        )}
        <div ref={messagesEndRef} />
      </div>
      {hasSuggestions && messages.length === 0 && (
        <ChatSuggestions onSelect={handleSend} />
      )}
      <ChatInputForm isDisabled={isBusy} onSubmit={handleSend} />
    </div>
  );
}

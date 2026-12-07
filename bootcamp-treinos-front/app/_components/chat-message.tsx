import { Streamdown } from "streamdown";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  role: "user" | "assistant";
  text: string;
  className?: string;
}

export function ChatMessage({ role, text, className }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex w-full flex-col pt-5",
        isUser ? "items-end pr-5 pl-[60px]" : "items-start pr-[60px] pl-5",
        className,
      )}
    >
      <div
        className={cn(
          "rounded-xl p-3 text-sm leading-[1.4]",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-foreground",
        )}
      >
        {isUser ? <p>{text}</p> : <Streamdown>{text}</Streamdown>}
      </div>
    </div>
  );
}

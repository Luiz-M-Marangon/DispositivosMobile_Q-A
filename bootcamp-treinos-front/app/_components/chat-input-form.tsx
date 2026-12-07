"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUp } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const chatInputSchema = z.object({
  message: z.string().trim().min(1),
});

type ChatInputValues = z.infer<typeof chatInputSchema>;

interface ChatInputFormProps {
  isDisabled: boolean;
  onSubmit: (message: string) => void;
}

export function ChatInputForm({ isDisabled, onSubmit }: ChatInputFormProps) {
  const form = useForm<ChatInputValues>({
    resolver: zodResolver(chatInputSchema),
    mode: "onChange",
    defaultValues: { message: "" },
  });

  const handleSubmit = ({ message }: ChatInputValues) => {
    onSubmit(message);
    form.reset();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex w-full items-center gap-2 border-t border-border p-5"
      >
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input
                  placeholder="Digite sua mensagem"
                  autoComplete="off"
                  className="h-auto rounded-full border-secondary bg-secondary px-4 py-3 text-sm shadow-none placeholder:text-muted-foreground md:text-sm"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button
          type="submit"
          size="icon"
          aria-label="Enviar mensagem"
          disabled={isDisabled || !form.formState.isValid}
          className="size-[42px] shrink-0 rounded-full [&_svg:not([class*='size-'])]:size-5"
        >
          <ArrowUp />
        </Button>
      </form>
    </Form>
  );
}

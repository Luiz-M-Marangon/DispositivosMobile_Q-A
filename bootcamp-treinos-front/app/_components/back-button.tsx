"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function BackButton() {
  const router = useRouter();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Voltar"
      onClick={() => router.back()}
      className="size-6 [&_svg:not([class*='size-'])]:size-6"
    >
      <ChevronLeft />
    </Button>
  );
}

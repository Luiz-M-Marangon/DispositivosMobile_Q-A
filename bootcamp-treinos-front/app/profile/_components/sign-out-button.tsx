"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSignOut = () =>
    startTransition(async () => {
      await authClient.signOut();
      router.replace("/auth");
    });

  return (
    <Button
      variant="ghost"
      disabled={isPending}
      onClick={handleSignOut}
      className="h-auto gap-2 rounded-full px-4 py-2 text-base leading-none font-semibold text-destructive hover:text-destructive [&_svg:not([class*='size-'])]:size-4"
    >
      Sair da conta
      <LogOut />
    </Button>
  );
}

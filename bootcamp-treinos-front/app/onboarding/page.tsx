import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChatPanel } from "../_components/chat-panel";
import { requireSession } from "../_lib/require-session";

const ONBOARDING_WELCOME_MESSAGES = [
  "Bem-vindo ao FIT.AI! 🎉",
  "O app que vai transformar a forma como você treina. Aqui você monta seu plano de treino personalizado, acompanha sua evolução com estatísticas detalhadas e conta com uma IA disponível 24h para te guiar em cada exercício.",
  "Tudo pensado para você alcançar seus objetivos de forma inteligente e consistente.",
  "Vamos configurar seu perfil?",
];

export default async function OnboardingPage() {
  await requireSession();

  return (
    <main className="flex h-svh flex-col bg-background">
      <ChatPanel
        className="rounded-none"
        initialMessage="Quero começar a melhorar minha saúde"
        welcomeMessages={ONBOARDING_WELCOME_MESSAGES}
        hasSuggestions={false}
        headerAction={
          <Button
            asChild
            className="h-auto rounded-full px-4 py-2 text-sm leading-none font-semibold"
          >
            <Link href="/">Acessar FIT.AI</Link>
          </Button>
        }
      />
    </main>
  );
}

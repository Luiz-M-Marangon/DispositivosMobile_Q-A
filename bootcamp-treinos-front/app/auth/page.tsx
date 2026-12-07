import Image from "next/image";
import { redirect } from "next/navigation";
import { getSession } from "../_lib/get-session";
import { GoogleSignInButton } from "./_components/google-sign-in-button";

export default async function AuthPage() {
  const session = await getSession();

  if (session) {
    redirect("/");
  }

  return (
    <main className="relative min-h-svh overflow-hidden bg-foreground">
      <div className="absolute inset-x-0 top-[-9.82%] h-full">
        <Image
          src="/images/login-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[45.6%_center]"
        />
      </div>

      <Image
        src="/images/fit-ai-logo.svg"
        alt="FIT.AI"
        width={84.625}
        height={38.407}
        priority
        className="absolute top-12 left-1/2 -translate-x-1/2"
      />

      <section className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-[60px] rounded-t-[20px] bg-primary px-5 pt-12 pb-10">
        <div className="flex w-full flex-col items-center gap-6">
          <h1 className="w-full text-center text-[32px] leading-[1.05] font-semibold text-primary-foreground">
            O app que vai transformar a forma como você treina.
          </h1>
          <GoogleSignInButton />
        </div>
        <p className="text-xs leading-[1.4] text-primary-foreground/70">
          ©2026 Copyright FIT.AI. Todos os direitos reservados
        </p>
      </section>
    </main>
  );
}

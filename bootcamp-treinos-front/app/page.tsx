import { redirect } from "next/navigation";
import { getSession } from "./_lib/get-session";

export default async function Home() {
  const session = await getSession();

  if (!session) {
    redirect("/auth");
  }

  return (
    <main className="flex min-h-svh items-center justify-center p-5">
      <p>Olá, {session.user.name}</p>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BottomNav } from "./_components/bottom-nav";
import { ConsistencyTracker } from "./_components/consistency-tracker";
import { RestDayCard } from "./_components/rest-day-card";
import { SectionHeader } from "./_components/section-header";
import { StreakBadge } from "./_components/streak-badge";
import { WorkoutDayCard } from "./_components/workout-day-card";
import { getHomeData } from "./_lib/api/fetch-generated";
import { requireSession } from "./_lib/require-session";
import { getTodayDate } from "./_lib/today";

export default async function Home() {
  const session = await requireSession();
  const today = getTodayDate();
  const homeData = await getHomeData(today);

  if (homeData.status !== 200) {
    return null;
  }

  const { todayWorkoutDay, workoutStreak, consistencyByDay } = homeData.data;
  const [firstName] = session.user.name.split(" ");
  const todayWorkoutDayHref = todayWorkoutDay
    ? `/workout-plans/${todayWorkoutDay.workoutPlanId}/days/${todayWorkoutDay.id}`
    : undefined;

  return (
    <main className="flex min-h-svh flex-col items-center bg-background pb-28">
      <section className="relative flex h-[296px] w-full flex-col items-start justify-between overflow-hidden rounded-b-[20px] px-5 pt-5 pb-10">
        <div className="absolute inset-x-0 top-[-64.07%] h-[184.2%]">
          <Image
            src="/images/home-banner.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(242.47deg,transparent_34.457%,var(--foreground)_100%)]" />
        <span className="relative font-anton text-[22px] leading-[1.15] text-background uppercase">
          Fit.ai
        </span>
        <div className="relative flex w-full items-end justify-between">
          <div className="flex flex-col items-start gap-1.5">
            <h1 className="text-2xl leading-[1.05] font-semibold text-background">
              Olá, {firstName}
            </h1>
            <p className="text-sm leading-[1.15] text-background/70">
              Bora treinar hoje?
            </p>
          </div>
          {todayWorkoutDayHref && (
            <Button
              asChild
              className="h-auto rounded-full px-4 py-2 text-sm leading-none font-semibold"
            >
              <Link href={todayWorkoutDayHref}>Bora!</Link>
            </Button>
          )}
        </div>
      </section>

      <section className="flex w-full flex-col gap-3 px-5 pt-5">
        <SectionHeader title="Consistência" actionLabel="Ver histórico" />
        <div className="flex w-full items-center gap-3">
          <ConsistencyTracker consistencyByDay={consistencyByDay} today={today} />
          <StreakBadge workoutStreak={workoutStreak} />
        </div>
      </section>

      <section className="flex w-full flex-col gap-3 p-5">
        <SectionHeader title="Treino de Hoje" actionLabel="Ver treinos" />
        {todayWorkoutDay?.isRest && (
          <RestDayCard weekDay={todayWorkoutDay.weekDay} />
        )}
        {todayWorkoutDay && !todayWorkoutDay.isRest && (
          <WorkoutDayCard
            workoutDay={todayWorkoutDay}
            href={todayWorkoutDayHref}
          />
        )}
        {!todayWorkoutDay && (
          <p className="text-sm text-muted-foreground">
            Nenhum treino programado para hoje.
          </p>
        )}
      </section>

      <BottomNav activeSection="home" />
    </main>
  );
}

import { Goal } from "lucide-react";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/app/_components/bottom-nav";
import { PageBanner } from "@/app/_components/page-banner";
import { RestDayCard } from "@/app/_components/rest-day-card";
import { WorkoutDayCard } from "@/app/_components/workout-day-card";
import { getWorkoutPlan } from "@/app/_lib/api/fetch-generated";
import { requireOnboardedUser } from "@/app/_lib/require-onboarded-user";
import { sortByWeekDay } from "@/app/_lib/week-day";

interface WorkoutPlanPageProps {
  params: Promise<{ id: string }>;
}

export default async function WorkoutPlanPage({
  params,
}: WorkoutPlanPageProps) {
  await requireOnboardedUser();
  const { id: workoutPlanId } = await params;
  const workoutPlanData = await getWorkoutPlan(workoutPlanId);

  if (workoutPlanData.status !== 200) {
    notFound();
  }

  const workoutPlan = workoutPlanData.data;
  const workoutDays = sortByWeekDay(workoutPlan.workoutDays);

  return (
    <main className="flex min-h-svh flex-col items-center bg-background pb-28">
      <PageBanner
        imageSrc="/images/plan-banner.png"
        overlayClassName="bg-[linear-gradient(238.09deg,transparent_0%,color-mix(in_oklch,var(--foreground)_80%,transparent)_100%)]"
      >
        <div className="flex flex-col items-start gap-3">
          <Badge className="gap-1 rounded-full px-2.5 py-[5px] text-xs leading-none font-semibold uppercase [&>svg]:size-4">
            <Goal />
            {workoutPlan.name}
          </Badge>
          <h1 className="text-2xl leading-[1.05] font-semibold text-background">
            Plano de Treino
          </h1>
        </div>
      </PageBanner>

      <section className="flex w-full flex-col gap-3 p-5">
        {workoutDays.map((workoutDay) => {
          const href = `/workout-plans/${workoutPlanId}/days/${workoutDay.id}`;

          return workoutDay.isRest ? (
            <RestDayCard
              key={workoutDay.id}
              weekDay={workoutDay.weekDay}
              href={href}
            />
          ) : (
            <WorkoutDayCard
              key={workoutDay.id}
              workoutDay={workoutDay}
              href={href}
            />
          );
        })}
      </section>

      <BottomNav activeSection="calendar" />
    </main>
  );
}

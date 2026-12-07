import dayjs from "dayjs";
import { CircleCheck, CirclePercent, Hourglass } from "lucide-react";
import { AppHeader } from "../_components/app-header";
import { BottomNav } from "../_components/bottom-nav";
import { SectionHeader } from "../_components/section-header";
import { getStats } from "../_lib/api/fetch-generated";
import { formatDurationInHoursAndMinutes } from "../_lib/format-duration";
import { requireOnboardedUser } from "../_lib/require-onboarded-user";
import { ConsistencyHeatmap } from "./_components/consistency-heatmap";
import { StatCard } from "../_components/stat-card";
import { StreakBanner } from "./_components/streak-banner";

export default async function StatsPage() {
  await requireOnboardedUser();
  const from = dayjs()
    .subtract(2, "month")
    .startOf("month")
    .format("YYYY-MM-DD");
  const to = dayjs().endOf("month").format("YYYY-MM-DD");
  const statsData = await getStats({ from, to });

  if (statsData.status !== 200) {
    return null;
  }

  const {
    workoutStreak,
    consistencyByDay,
    completedWorkoutsCount,
    conclusionRate,
    totalTimeInSeconds,
  } = statsData.data;

  return (
    <main className="flex min-h-svh flex-col items-center bg-background pb-28">
      <AppHeader />
      <div className="w-full px-5">
        <StreakBanner workoutStreak={workoutStreak} />
      </div>
      <section className="flex w-full flex-col gap-3 p-5">
        <SectionHeader title="Consistência" />
        <ConsistencyHeatmap
          consistencyByDay={consistencyByDay}
          from={from}
          to={to}
        />
        <div className="flex w-full items-stretch gap-3">
          <StatCard
            icon={CircleCheck}
            value={String(completedWorkoutsCount)}
            label="Treinos Feitos"
          />
          <StatCard
            icon={CirclePercent}
            value={`${Math.round(conclusionRate * 100)}%`}
            label="Taxa de conclusão"
          />
        </div>
        <StatCard
          icon={Hourglass}
          value={formatDurationInHoursAndMinutes(totalTimeInSeconds)}
          label="Tempo Total"
          className="w-full"
        />
      </section>
      <BottomNav activeSection="stats" />
    </main>
  );
}

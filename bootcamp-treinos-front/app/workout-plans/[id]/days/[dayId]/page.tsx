import { notFound } from "next/navigation";
import { BottomNav } from "@/app/_components/bottom-nav";
import { PageTopBar } from "@/app/_components/page-top-bar";
import { RestDayCard } from "@/app/_components/rest-day-card";
import { WorkoutDayCard } from "@/app/_components/workout-day-card";
import { getWorkoutDay } from "@/app/_lib/api/fetch-generated";
import { requireOnboardedUser } from "@/app/_lib/require-onboarded-user";
import { isToday, WEEK_DAY_LABELS } from "@/app/_lib/week-day";
import { CompleteWorkoutButton } from "./_components/complete-workout-button";
import { CompletedWorkoutButton } from "./_components/completed-workout-button";
import { ExerciseCard } from "./_components/exercise-card";
import { StartWorkoutButton } from "./_components/start-workout-button";

interface WorkoutDayPageProps {
  params: Promise<{ id: string; dayId: string }>;
}

export default async function WorkoutDayPage({ params }: WorkoutDayPageProps) {
  await requireOnboardedUser();
  const { id: workoutPlanId, dayId: workoutDayId } = await params;
  const workoutDayData = await getWorkoutDay(workoutPlanId, workoutDayId);

  if (workoutDayData.status !== 200) {
    notFound();
  }

  const workoutDay = workoutDayData.data;
  const completedSession = workoutDay.sessions.find(
    (session) => session.completedAt,
  );
  const inProgressSession = workoutDay.sessions.find(
    (session) => !session.completedAt,
  );
  const hasSession = workoutDay.sessions.length > 0;
  const title = isToday(workoutDay.weekDay)
    ? "Treino de Hoje"
    : WEEK_DAY_LABELS[workoutDay.weekDay];

  const cardAction = completedSession ? (
    <CompletedWorkoutButton />
  ) : (
    !hasSession && (
      <StartWorkoutButton
        workoutPlanId={workoutPlanId}
        workoutDayId={workoutDayId}
      />
    )
  );

  return (
    <main className="flex min-h-svh flex-col items-center bg-background pb-28">
      <section className="flex w-full flex-col gap-5 p-5">
        <PageTopBar title={title} />
        {workoutDay.isRest ? (
          <RestDayCard weekDay={workoutDay.weekDay} />
        ) : (
          <WorkoutDayCard
            workoutDay={{
              ...workoutDay,
              exercisesCount: workoutDay.exercises.length,
            }}
            action={cardAction}
          />
        )}
        {workoutDay.exercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
        {inProgressSession && !completedSession && (
          <CompleteWorkoutButton
            workoutPlanId={workoutPlanId}
            workoutDayId={workoutDayId}
            sessionId={inProgressSession.id}
          />
        )}
      </section>
      <BottomNav activeSection="calendar" />
    </main>
  );
}

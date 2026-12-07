import { redirect } from "next/navigation";
import { getHomeData, getUserTrainData } from "./api/fetch-generated";
import { requireSession } from "./require-session";
import { getTodayDate } from "./today";

export async function requireOnboardedUser() {
  const session = await requireSession();
  const [homeData, trainData] = await Promise.all([
    getHomeData(getTodayDate()),
    getUserTrainData(),
  ]);

  const hasActiveWorkoutPlan =
    homeData.status === 200 && Boolean(homeData.data.activeWorkoutPlanId);
  const hasTrainData = trainData.status === 200 && Boolean(trainData.data);

  if (!hasActiveWorkoutPlan || !hasTrainData) {
    redirect("/onboarding");
  }

  return session;
}

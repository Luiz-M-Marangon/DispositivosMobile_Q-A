import { BicepsFlexed, Ruler, User, WeightTilde } from "lucide-react";
import { AppHeader } from "../_components/app-header";
import { BottomNav } from "../_components/bottom-nav";
import { StatCard } from "../_components/stat-card";
import { getUserTrainData } from "../_lib/api/fetch-generated";
import { requireOnboardedUser } from "../_lib/require-onboarded-user";
import { SignOutButton } from "./_components/sign-out-button";
import { UserSummary } from "./_components/user-summary";

export default async function ProfilePage() {
  const session = await requireOnboardedUser();
  const trainDataResponse = await getUserTrainData();
  const trainData =
    trainDataResponse.status === 200 ? trainDataResponse.data : null;

  return (
    <main className="flex min-h-svh flex-col items-center bg-background pb-28">
      <AppHeader />
      <section className="flex w-full flex-col items-center gap-5 p-5">
        <UserSummary name={session.user.name} image={session.user.image} />
        {trainData && (
          <div className="grid w-full grid-cols-2 gap-3">
            <StatCard
              icon={WeightTilde}
              value={String(trainData.weightInGrams / 1000)}
              label="KG"
            />
            <StatCard
              icon={Ruler}
              value={String(trainData.heightInCentimeters)}
              label="CM"
            />
            <StatCard
              icon={BicepsFlexed}
              value={`${trainData.bodyFatPercentage}%`}
              label="GC"
            />
            <StatCard icon={User} value={String(trainData.age)} label="ANOS" />
          </div>
        )}
        <SignOutButton />
      </section>
      <BottomNav activeSection="profile" />
    </main>
  );
}

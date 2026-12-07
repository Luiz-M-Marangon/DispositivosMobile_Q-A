import {
  Calendar,
  ChartNoAxesColumn,
  House,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getHomeData } from "../_lib/api/fetch-generated";
import { getTodayDate } from "../_lib/today";
import { BottomNavItem } from "./bottom-nav-item";

export type BottomNavSection = "home" | "calendar" | "stats" | "profile";

interface BottomNavProps {
  activeSection: BottomNavSection;
}

export async function BottomNav({ activeSection }: BottomNavProps) {
  const homeData = await getHomeData(getTodayDate());
  const activeWorkoutPlanId =
    homeData.status === 200 ? homeData.data.activeWorkoutPlanId : undefined;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center gap-6 rounded-t-[20px] border border-border bg-background px-6 py-4">
      <BottomNavItem
        icon={House}
        label="Início"
        href="/"
        isActive={activeSection === "home"}
      />
      <BottomNavItem
        icon={Calendar}
        label="Plano de treino"
        href={
          activeWorkoutPlanId
            ? `/workout-plans/${activeWorkoutPlanId}`
            : undefined
        }
        isActive={activeSection === "calendar"}
      />
      <Button
        aria-label="Abrir chat"
        className="size-14 rounded-full [&_svg:not([class*='size-'])]:size-6"
      >
        <Sparkles />
      </Button>
      <BottomNavItem
        icon={ChartNoAxesColumn}
        label="Estatísticas"
        href="/stats"
        isActive={activeSection === "stats"}
      />
      <BottomNavItem
        icon={UserRound}
        label="Perfil"
        href="/profile"
        isActive={activeSection === "profile"}
      />
    </nav>
  );
}

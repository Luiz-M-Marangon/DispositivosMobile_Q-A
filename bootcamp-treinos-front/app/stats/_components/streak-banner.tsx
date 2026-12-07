import Image from "next/image";

interface StreakBannerProps {
  workoutStreak: number;
}

export function StreakBanner({ workoutStreak }: StreakBannerProps) {
  const isActive = workoutStreak > 0;
  const variant = isActive ? "active" : "inactive";

  return (
    <section className="relative flex w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-xl px-5 py-10">
      <Image
        src={`/images/stats-banner-${variant}.png`}
        alt=""
        fill
        priority
        sizes="(max-width: 768px) 100vw, 400px"
        className="object-cover"
      />
      <div className="relative flex flex-col items-center gap-3">
        <div className="rounded-full border border-background/12 bg-background/12 p-3 backdrop-blur-[4px]">
          <Image
            src={`/images/stats-fire-${variant}.svg`}
            alt=""
            width={32}
            height={32}
          />
        </div>
        <div className="flex flex-col items-center gap-1 text-background">
          <p className="text-center text-5xl leading-[0.95] font-semibold">
            {workoutStreak} dias
          </p>
          <p className="text-base leading-[1.15] opacity-60">Sequência Atual</p>
        </div>
      </div>
    </section>
  );
}

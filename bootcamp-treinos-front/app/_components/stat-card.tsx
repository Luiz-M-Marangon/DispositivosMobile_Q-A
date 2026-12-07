import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  className?: string;
}

export function StatCard({
  icon: Icon,
  value,
  label,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col items-center gap-5 rounded-xl bg-primary/8 p-5",
        className,
      )}
    >
      <div className="rounded-full bg-primary/8 p-[9px]">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="flex flex-col items-center gap-1.5 whitespace-nowrap">
        <p className="text-2xl leading-[1.15] font-semibold text-foreground">
          {value}
        </p>
        <p className="text-xs leading-[1.4] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

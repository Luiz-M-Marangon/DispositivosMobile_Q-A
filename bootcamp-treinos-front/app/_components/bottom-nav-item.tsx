import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BottomNavItemProps {
  icon: LucideIcon;
  label: string;
  href?: string;
  isActive?: boolean;
}

export function BottomNavItem({
  icon: Icon,
  label,
  href,
  isActive = false,
}: BottomNavItemProps) {
  const className = cn(
    "size-12 rounded-full text-subtle-foreground [&_svg:not([class*='size-'])]:size-6",
    isActive && "text-foreground",
  );

  if (!href) {
    return (
      <Button variant="ghost" aria-label={label} className={className}>
        <Icon />
      </Button>
    );
  }

  return (
    <Button variant="ghost" aria-label={label} className={className} asChild>
      <Link href={href}>
        <Icon />
      </Link>
    </Button>
  );
}

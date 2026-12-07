import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface UserSummaryProps {
  name: string;
  image?: string | null;
}

export function UserSummary({ name, image }: UserSummaryProps) {
  return (
    <div className="flex w-full items-center gap-3">
      <Avatar className="size-[52px]">
        {image && <AvatarImage src={image} alt={name} />}
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col items-start gap-1.5 whitespace-nowrap">
        <p className="text-lg leading-[1.05] font-semibold text-foreground">
          {name}
        </p>
        <p className="text-sm leading-[1.15] text-foreground/70">
          Plano Básico
        </p>
      </div>
    </div>
  );
}

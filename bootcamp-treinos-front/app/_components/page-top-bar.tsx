import { BackButton } from "./back-button";

interface PageTopBarProps {
  title: string;
}

export function PageTopBar({ title }: PageTopBarProps) {
  return (
    <div className="flex w-full items-center justify-between">
      <BackButton />
      <h1 className="text-lg leading-[1.4] font-semibold text-foreground">
        {title}
      </h1>
      <div className="size-6" />
    </div>
  );
}

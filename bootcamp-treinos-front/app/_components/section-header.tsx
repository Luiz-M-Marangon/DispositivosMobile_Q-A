interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
}

export function SectionHeader({ title, actionLabel }: SectionHeaderProps) {
  return (
    <div className="flex w-full items-center justify-between leading-[1.4]">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      {actionLabel && (
        <span className="text-xs text-primary">{actionLabel}</span>
      )}
    </div>
  );
}

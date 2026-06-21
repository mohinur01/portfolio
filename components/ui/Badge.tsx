import { cn } from "@/lib/utils";

export function Badge({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border border-accent-100 bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-100",
        className
      )}
    >
      {children}
    </span>
  );
}

import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
};

export function Card({ children, className, as: Component = "div", ...props }: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-lg border border-ink-200 bg-white/95 p-6 shadow-soft transition-colors dark:border-white/10 dark:bg-white/[0.045]",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("px-5 py-20 sm:px-8 lg:px-10", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

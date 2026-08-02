import { cn } from "@/lib/utils";

export function GlassCard({
  className,
  children,
  glow = false,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }) {
  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-2xl",
        glow && "shadow-glow",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

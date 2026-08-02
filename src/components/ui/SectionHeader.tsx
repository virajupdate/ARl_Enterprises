import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <header
      className={cn(
        "mx-auto max-w-2xl",
        align === "center" ? "text-center" : "text-left mx-0",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.24em] text-electric-500">{eyebrow}</p>
      )}
      <h2 className="mt-3 font-display text-display-md">{title}</h2>
      {description && (
        <p className="mt-4 text-ink-600">{description}</p>
      )}
    </header>
  );
}

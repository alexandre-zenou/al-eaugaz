import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Eyebrow + title + optional lead, used to open every section. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  /** `dark` = dark text on light surface. `light` = light text on dark surface. */
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-2xl text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]",
            tone === "light" ? "text-aqua-300" : "text-azure-700",
            align === "center" && "justify-center",
          )}
        >
          {align === "left" && (
            <span
              className={cn(
                "h-px w-8",
                tone === "light" ? "bg-aqua-400" : "bg-azure-500",
              )}
            />
          )}
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-4 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.06]",
          tone === "light" ? "text-white" : "text-azure-950",
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            tone === "light" ? "text-white/70" : "text-muted",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}

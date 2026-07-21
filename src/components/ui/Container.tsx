import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Centered page gutter. One max-width across the whole site. */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-[1200px] px-6 sm:px-8", className)}>
      {children}
    </Tag>
  );
}

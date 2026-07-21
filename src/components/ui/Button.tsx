import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

type Variant = "primary" | "outline" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold leading-none transition-all duration-200 ease-out select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-azure-500 text-white shadow-[0_10px_30px_-12px_rgba(47,114,240,0.7)] hover:bg-azure-600 active:scale-[0.98] before:absolute before:inset-0 before:-translate-x-full before:skew-x-[-12deg] before:bg-gradient-to-r before:from-transparent before:via-white/35 before:to-transparent hover:before:animate-[shine_0.9s_ease-out]",
  outline:
    "border border-azure-900/15 text-azure-900 hover:border-azure-500 hover:text-azure-700",
  light:
    "border border-white/25 text-white hover:bg-white/10 active:scale-[0.98]",
  ghost: "text-azure-900 hover:text-azure-700",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
};

type Props = {
  href?: string;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: IconName;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function Button({
  href,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  className,
  children,
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const inner = (
    <span className="relative z-10 inline-flex items-center gap-2">
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {iconRight && (
        <Icon
          name={iconRight}
          size={18}
          className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
        />
      )}
    </span>
  );

  if (href && href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {inner}
    </a>
  );
}

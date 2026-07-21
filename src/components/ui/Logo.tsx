import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

/** À l'eau gaz wordmark. `gaz` always in the aqua (flame-amber) accent. */
export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      aria-label="À l'eau gaz, Accueil"
      className={cn(
        "group inline-flex items-center gap-2.5 font-display text-[1.4rem] leading-none tracking-tight transition-colors",
        tone === "light" ? "text-white" : "text-azure-950",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg transition-transform duration-300 group-hover:-rotate-6",
          tone === "light"
            ? "bg-white/10 text-aqua-300"
            : "bg-azure-500 text-white",
        )}
      >
        <Icon name="flame" size={19} stroke={2} />
      </span>
      <span>
        À l&apos;eau
        <span className={tone === "light" ? "text-aqua-300" : "text-aqua-600"}>
          {" "}
          gaz
        </span>
      </span>
    </Link>
  );
}

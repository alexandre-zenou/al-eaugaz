import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Service } from "@/lib/site";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      data-stagger-item
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-ice-light p-7 transition-all duration-300 hover:-translate-y-1 hover:border-azure-300 hover:shadow-[0_22px_50px_-28px_rgba(28,69,173,0.55)]"
    >
      {/* Soft water glow on hover */}
      <span className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-aqua-200/0 blur-2xl transition-colors duration-500 group-hover:bg-aqua-200/40" />
      <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-azure-950 text-aqua-300 transition-colors duration-300 group-hover:bg-azure-500 group-hover:text-white">
        <Icon name={service.icon} size={24} />
      </span>
      <h3 className="relative mt-5 font-display text-2xl text-azure-950">
        {service.title}
      </h3>
      <p className="relative mt-2 flex-1 leading-relaxed text-muted">
        {service.short}
      </p>
      <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-azure-700">
        En savoir plus
        <Icon
          name="arrow"
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}

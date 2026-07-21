import Link from "next/link";
import { Container } from "@/components/ui/Container";

type Crumb = { label: string; href?: string };

/** Azure header band for sub-pages: breadcrumb + eyebrow + title + lead. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  breadcrumb?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-azure-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_120%_at_85%_0%,rgba(34,192,230,0.14),transparent_55%)]" />
      <Container className="relative py-16 lg:py-24">
        {breadcrumb && (
          <nav aria-label="Fil d’Ariane" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
              {breadcrumb.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-white/30">/</span>}
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="transition-colors hover:text-aqua-300"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white/80">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-aqua-300">
            <span className="h-px w-8 bg-aqua-400" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.03]">
          {title}
        </h1>
        {lead && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
            {lead}
          </p>
        )}
      </Container>
    </section>
  );
}

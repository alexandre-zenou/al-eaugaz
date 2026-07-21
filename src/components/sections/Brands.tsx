import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealStagger } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { brands, type BrandTag } from "@/lib/site";

function BrandTile({
  name,
  note,
  className,
}: {
  name: string;
  note: string;
  className?: string;
}) {
  return (
    <div
      data-stagger-item
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-ice-light px-5 py-10 text-center transition-all duration-300 hover:-translate-y-1 hover:border-azure-300",
        className,
      )}
    >
      <span className="font-display text-2xl leading-tight tracking-tight text-azure-950">
        {name}
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
        {note}
      </span>
    </div>
  );
}

/**
 * Partner-brand wall: credibility for fixtures and water-heaters we install.
 * Typographic placeholders for now; drop real logo SVGs in later.
 * `compact` is the service-page variant (eyebrow + tiles, no large heading).
 * `filter` narrows the list to the brands relevant to one equipment family.
 */
export function Brands({
  compact = false,
  filter,
}: {
  compact?: boolean;
  filter?: BrandTag;
}) {
  const list = filter
    ? brands.list.filter((brand) => brand.tags.includes(filter))
    : brands.list;

  if (compact) {
    return (
      <section className="border-t border-line py-14 lg:py-16">
        <Container>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-azure-700">
              <span className="h-px w-8 bg-azure-500" />
              {brands.eyebrow}
            </p>
          </Reveal>
          <RevealStagger className="mt-7 flex flex-wrap gap-4 sm:gap-5">
            {list.map((brand) => (
              <BrandTile
                key={brand.name}
                name={brand.name}
                note={brand.note}
                className="w-[calc(50%-0.5rem)] sm:w-52"
              />
            ))}
          </RevealStagger>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-t border-line bg-ice-dark/50 py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={brands.eyebrow}
            title={brands.title}
            text={brands.text}
            className="max-w-2xl"
          />
        </Reveal>
        <RevealStagger className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {list.map((brand) => (
            <BrandTile key={brand.name} name={brand.name} note={brand.note} />
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}

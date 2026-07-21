import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealStagger } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { testimonials } from "@/lib/site";

type Testimonial = (typeof testimonials)[number];

function Card({ t, featured }: { t: Testimonial; featured?: boolean }) {
  return (
    <figure
      data-stagger-item
      className={cn(
        "flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1",
        featured
          ? "border-azure-200 bg-azure-50 lg:col-span-2"
          : "border-line bg-ice-light hover:border-azure-300",
      )}
    >
      <div className="flex items-center justify-between">
        <Icon name="quote" size={featured ? 34 : 26} className="text-azure-500" />
        <div className="flex gap-0.5 text-aqua-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <Icon key={i} name="star" size={14} />
          ))}
        </div>
      </div>
      <blockquote
        className={cn(
          "mt-4 flex-1 leading-relaxed text-ink/85",
          featured ? "text-xl sm:text-2xl" : "text-[15px]",
        )}
      >
        {t.quote}
      </blockquote>
      <figcaption className="mt-6 border-t border-line pt-4">
        <p className="font-semibold text-azure-950">{t.name}</p>
        <p className="text-sm text-muted">{t.context}</p>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const [featured, ...rest] = testimonials;
  return (
    <section className="bg-ice-dark/40 py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Témoignages"
            title="Ils nous ont fait confiance."
            text="Des particuliers et des professionnels du Val-de-Marne et de l’est parisien."
            className="max-w-2xl"
          />
        </Reveal>

        <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Card t={featured} featured />
          {rest.map((t) => (
            <Card key={t.name} t={t} />
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}

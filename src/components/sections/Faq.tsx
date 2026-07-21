import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { faq, site } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Questions fréquentes"
              title="Tout ce que vous vous demandez."
            />
            <div className="mt-8 rounded-2xl border border-line bg-ice-light p-6">
              <p className="flex items-center gap-2 font-semibold text-azure-950">
                <Icon name="phone" size={18} className="text-azure-600" />
                Vous ne trouvez pas votre réponse ?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Appelez-nous, on répond à toute heure et on vous oriente.
              </p>
              <Button
                href={`tel:${site.phone.tel}`}
                variant="primary"
                size="sm"
                icon="phone"
                className="mt-4"
              >
                {site.phone.display}
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal as="div" className="divide-y divide-line border-y border-line">
          {faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-azure-950 [&::-webkit-details-marker]:hidden">
                {item.q}
                <Icon
                  name="chevron"
                  size={20}
                  className="shrink-0 text-azure-600 transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

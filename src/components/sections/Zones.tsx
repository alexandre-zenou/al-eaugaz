import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ZonesMap } from "@/components/ui/ZonesMap";
import { zones } from "@/lib/site";

export function Zones() {
  return (
    <section id="zones" className="py-24 lg:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow={zones.eyebrow}
            title={zones.title}
            text={zones.text}
            className="max-w-md"
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/zones" variant="outline" iconRight="arrow">
              Voir toutes les zones
            </Button>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <Icon name="pin" size={17} className="text-azure-600" />
            Votre quartier n’est pas listé ? Appelez-nous, on en discute.
          </p>
        </Reveal>

        <Reveal>
          <ZonesMap />
        </Reveal>
      </Container>
    </section>
  );
}

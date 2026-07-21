import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { RevealStagger, Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site, zones } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zones d’intervention · Val-de-Marne & est parisien",
  description:
    "À l'eau gaz intervient dans tout le Val-de-Marne (Villiers-sur-Marne, Champigny, Créteil, Saint-Maur, Le Plessis-Trévise) et l’est parisien jusqu’à Paris. Chauffage, pompe à chaleur, climatisation, plomberie.",
  alternates: { canonical: "/zones" },
};

export default function ZonesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Zones", url: "/zones" },
        ])}
      />
      <PageHeader
        eyebrow={zones.eyebrow}
        title="Basés à Villiers-sur-Marne, proches de chez vous."
        lead="Nous couvrons tout le Val-de-Marne et l’est de l’Île-de-France, jusqu’à Paris. Contactez-nous pour connaître les délais d’intervention dans votre secteur."
        breadcrumb={[{ label: "Accueil", href: "/" }, { label: "Zones" }]}
      />

      <section className="py-20 lg:py-28">
        <Container>
          <RevealStagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {zones.list.map((zone) => {
              const primary = zone === zones.primary;
              return (
                <div
                  key={zone}
                  data-stagger-item
                  className={
                    primary
                      ? "flex items-center gap-3 rounded-xl border border-azure-300 bg-azure-50 px-5 py-5 text-azure-950"
                      : "flex items-center gap-3 rounded-xl border border-line bg-ice-light px-5 py-5 text-ink/80"
                  }
                >
                  <Icon
                    name="pin"
                    size={20}
                    className={primary ? "text-azure-600" : "text-azure-300"}
                  />
                  <span className="font-semibold">{zone}</span>
                </div>
              );
            })}
          </RevealStagger>

          <Reveal
            as="div"
            className="mt-14 rounded-2xl border border-line bg-ice-light p-8 lg:p-10"
          >
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Icon name="clock" size={24} className="shrink-0 text-azure-600" />
                <div>
                  <p className="font-semibold text-azure-950">Joignables 7j/7</p>
                  <p className="mt-1 text-sm text-muted">{site.hours.emergency}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="shield" size={24} className="shrink-0 text-azure-600" />
                <div>
                  <p className="font-semibold text-azure-950">Artisan certifié RGE &amp; PG</p>
                  <p className="mt-1 text-sm text-muted">
                    30 ans d’expérience et une intervention rapide dans tout le secteur.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="pin" size={24} className="shrink-0 text-azure-600" />
                <div>
                  <p className="font-semibold text-azure-950">Votre commune ?</p>
                  <p className="mt-1 text-sm text-muted">
                    Pas listé ? Appelez-nous, on vérifie votre secteur.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Button href={`tel:${site.phone.tel}`} variant="primary" icon="phone">
                {site.phone.display}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

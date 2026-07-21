import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { RevealStagger } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nos services · Chauffage, PAC, Climatisation, Plomberie",
  description:
    "Pompe à chaleur, chaudière gaz, climatisation réversible, plomberie, eau chaude sanitaire, rénovation salle de bain et rénovation énergétique dans le Val-de-Marne et l’est parisien. Certifié RGE & PG. Devis gratuit.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Services", url: "/services" },
        ])}
      />
      <PageHeader
        eyebrow="Nos services"
        title="Un seul artisan pour tout votre confort thermique."
        lead="De l’installation d’une pompe à chaleur à l’entretien de votre chaudière gaz, en passant par la climatisation et la plomberie, artisan certifié RGE &amp; Professionnel du Gaz, nous intervenons proprement et garantissons chaque travail."
        breadcrumb={[{ label: "Accueil", href: "/" }, { label: "Services" }]}
      />

      <section className="py-20 lg:py-28">
        <Container>
          <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </RevealStagger>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

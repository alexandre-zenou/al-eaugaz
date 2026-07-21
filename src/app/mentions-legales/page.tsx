import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site À l'eau gaz.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-8 first:border-t-0">
      <h2 className="font-display text-2xl text-azure-950">{title}</h2>
      <div className="mt-3 space-y-2 leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader
        title="Mentions légales"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Mentions légales" },
        ]}
      />
      <Container className="max-w-3xl py-16 lg:py-20">
        <p className="mb-6 rounded-lg border border-azure-200 bg-azure-50 px-4 py-3 text-sm text-azure-900">
          Contenu d’exemple : à compléter avec les informations légales réelles
          (SIRET, RCS, assurance, hébergeur) avant mise en ligne.
        </p>

        <Block title="Éditeur du site">
          <p>{site.legalName}</p>
          <p>
            {site.address.street}, {site.address.postalCode} {site.address.city}
          </p>
          <p>Téléphone : {site.phone.display}</p>
          <p>E-mail : {site.email}</p>
          <p>SIREN : 932 691 793</p>
          <p>SIRET : À compléter</p>
          <p>TVA intracommunautaire : À compléter</p>
          <p>Code NAF : 43.22B — Travaux d'installation d'équipements thermiques et de climatisation</p>
        </Block>

        <Block title="Directeur de la publication">
          <p>Le gérant de {site.legalName} (à compléter).</p>
        </Block>

        <Block title="Hébergement">
          <p>Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA · vercel.com</p>
        </Block>

        <Block title="Assurance & garanties">
          <p>
            Activité couverte par une assurance responsabilité civile
            professionnelle (références à compléter). Travaux garantis.
          </p>
        </Block>

        <Block title="Propriété intellectuelle">
          <p>
            L’ensemble des contenus de ce site (textes, visuels, logo) est
            protégé. Toute reproduction sans autorisation est interdite.
          </p>
        </Block>

        <Block title="Données personnelles">
          <p>
            Les informations transmises via le formulaire de contact servent
            uniquement à traiter votre demande. Conformément au RGPD, vous
            disposez d’un droit d’accès, de rectification et de suppression en
            écrivant à {site.email}.
          </p>
        </Block>
      </Container>
    </>
  );
}

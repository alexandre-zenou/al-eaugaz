import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { DevisForm } from "@/components/sections/DevisForm";
import { Icon, type IconName } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & devis gratuit · À l'eau gaz · Val-de-Marne",
  description:
    "Contactez À l'eau gaz, artisan chauffagiste et plombier à Villiers-sur-Marne (94). Pompe à chaleur, chaudière gaz, climatisation, plomberie. Devis gratuit, réactivité 7j/7.",
  alternates: { canonical: "/contact" },
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
)}`;

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: IconName;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azure-950 text-aqua-300">
        <Icon name={icon} size={20} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
        <div className="mt-1 text-azure-950">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Contact", url: "/contact" },
        ])}
      />
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre besoin."
        lead="Un projet d'installation, un entretien à planifier ou une panne à régler ? Appelez-nous ou remplissez le formulaire : nous revenons vers vous rapidement."
        breadcrumb={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Contact details */}
          <div>
            <div className="space-y-7">
              <InfoRow icon="phone" label="Téléphone">
                <a
                  href={`tel:${site.phone.tel}`}
                  className="font-display text-2xl text-azure-950 transition-colors hover:text-azure-700"
                >
                  {site.phone.display}
                </a>
              </InfoRow>
              <InfoRow icon="phone" label="WhatsApp">
                <a
                  href={site.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-azure-700"
                >
                  {site.whatsapp.display}
                </a>
              </InfoRow>
              <InfoRow icon="mail" label="E-mail">
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-azure-700"
                >
                  {site.email}
                </a>
              </InfoRow>
              <InfoRow icon="pin" label="Adresse">
                <p>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-azure-700 hover:underline"
                >
                  Voir sur Google Maps
                  <Icon name="arrow" size={14} />
                </a>
              </InfoRow>
              <InfoRow icon="clock" label="Horaires">
                <p>{site.hours.office}</p>
                <p className="text-azure-700">{site.hours.emergency}</p>
              </InfoRow>
            </div>

            <div className="mt-8 rounded-2xl border border-azure-200 bg-azure-50 p-5">
              <p className="flex items-center gap-2 font-semibold text-azure-900">
                <Icon name="bolt" size={18} className="text-azure-600" />
                Urgence en cours ?
              </p>
              <p className="mt-1.5 text-sm text-azure-900/80">
                N’attendez pas le formulaire : appelez-nous directement au{" "}
                {site.phone.display} ou écrivez-nous sur WhatsApp
                ({site.whatsapp.display}). Nous faisons notre possible pour
                intervenir au plus vite, 7j/7.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Localisation À l'eau gaz sur Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </div>

          {/* Devis form */}
          <DevisForm />
        </Container>
      </section>
    </>
  );
}

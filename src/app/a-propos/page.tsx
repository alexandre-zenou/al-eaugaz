import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal, RevealStagger } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "À propos · À l'eau gaz, expert confort thermique",
  description:
    "À l'eau gaz, artisan chauffagiste et plombier à Villiers-sur-Marne (94). 30 ans d'expérience, certifié RGE et Professionnel du Gaz, spécialisé en pompes à chaleur, chaudières gaz, climatisation et plomberie.",
  alternates: { canonical: "/a-propos" },
};

const values: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "shield",
    title: "Certifié RGE & PG",
    text: "Reconnu Garant de l'Environnement et Professionnel du Gaz : un travail conforme et des aides à la rénovation énergétique sécurisées.",
  },
  {
    icon: "euro",
    title: "Devis gratuit",
    text: "Devis détaillé et sans engagement. Le tarif est annoncé avant toute intervention, sans mauvaise surprise.",
  },
  {
    icon: "clock",
    title: "Réactif 7j/7",
    text: "Panne de chauffage, fuite ? Nous sommes joignables par téléphone et WhatsApp, et intervenons dans les meilleurs délais.",
  },
  {
    icon: "tools",
    title: "Un seul artisan",
    text: "Chauffage, pompe à chaleur, climatisation et plomberie : un interlocuteur unique pour tous vos travaux de confort thermique.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "À propos", url: "/a-propos" },
        ])}
      />
      <PageHeader
        eyebrow="À propos"
        title="Expert du confort thermique."
        lead="À l'eau gaz, c'est 30 ans d'expérience en chauffage, pompe à chaleur, climatisation et plomberie au service des particuliers et des professionnels du Val-de-Marne et de l'est parisien."
        breadcrumb={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
      />

      <section className="py-20 lg:py-28">
        <Container className="max-w-3xl">
          <Reveal as="div" className="space-y-6 text-lg leading-relaxed text-ink/90">
            <p>
              À l'eau gaz est une entreprise artisanale de confort thermique
              basée à Villiers-sur-Marne, dans le Val-de-Marne. Forts de 30 ans
              d'expérience, nous intervenons auprès des particuliers et des
              professionnels dans tout le Val-de-Marne et l'est de l'Île-de-France,
              jusqu'à Paris.
            </p>
            <p>
              Notre métier : installer, entretenir et dépanner tous vos équipements
              de confort — pompes à chaleur air/air et air/eau, chaudières gaz,
              climatisations réversibles, production d'eau chaude sanitaire — et
              assurer l'ensemble de vos travaux de plomberie et de rénovation de
              salle de bain. Un seul artisan pour tout votre logement.
            </p>
            <p>
              Notre conviction est simple : une installation bien dimensionnée,
              posée dans les règles et entretenue régulièrement, c'est du confort
              toute l'année — le fameux 20° — et des factures maîtrisées. C'est
              pour cela que nous sommes certifiés RGE et Professionnel du Gaz :
              pour vous offrir un travail conforme et vous faire bénéficier des
              aides à la rénovation énergétique (MaPrimeRénov', CEE).
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line bg-ice-dark/50 py-20 lg:py-28">
        <Container>
          <Reveal>
            <h2 className="max-w-2xl font-display text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.08] text-azure-950">
              Ce qui nous tient à cœur.
            </h2>
          </Reveal>
          <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                data-stagger-item
                className="flex gap-5 rounded-2xl border border-line bg-ice-light p-7"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-azure-950 text-aqua-300">
                  <Icon name={v.icon} size={24} />
                </span>
                <div>
                  <h3 className="font-display text-2xl text-azure-950">
                    {v.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
                </div>
              </div>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

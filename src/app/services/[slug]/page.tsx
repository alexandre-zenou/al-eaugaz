import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Brands } from "@/components/sections/Brands";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { services, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} · Val-de-Marne`,
    description: service.intro.slice(0, 155),
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== slug).slice(0, 3);
  const schema = serviceSchema(slug);

  return (
    <>
      {schema && <JsonLd data={schema} />}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Services", url: "/services" },
          { name: service.title, url: `/services/${service.slug}` },
        ])}
      />

      <PageHeader
        eyebrow="Service"
        title={service.title}
        lead={service.short}
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Reveal>
              <p className="text-xl leading-relaxed text-ink/90">
                {service.intro}
              </p>
            </Reveal>

            <Reveal as="div" className="mt-12">
              <h2 className="font-display text-3xl text-azure-950">
                Ce que nous faisons
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-ink/90">
                    <Icon
                      name="check"
                      size={20}
                      className="mt-0.5 shrink-0 text-azure-600"
                    />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal as="aside" className="lg:pt-2">
            <div className="sticky top-24 rounded-2xl border border-azure-900/12 bg-azure-950 p-7 text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-azure-500 text-white">
                <Icon name={service.icon} size={24} />
              </span>
              <h2 className="mt-5 font-display text-2xl text-white">
                Quand nous appeler
              </h2>
              <ul className="mt-4 space-y-2.5">
                {service.signs.map((sign) => (
                  <li
                    key={sign}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75"
                  >
                    <Icon
                      name="droplet"
                      size={16}
                      className="mt-0.5 shrink-0 text-aqua-400"
                    />
                    {sign}
                  </li>
                ))}
              </ul>

              <div className="my-6 h-px w-full bg-white/10" />

              <p className="flex items-center gap-2 text-sm text-white/80">
                <Icon name="euro" size={17} className="text-aqua-400" />
                {service.priceNote}
              </p>

              <Button
                href={`tel:${site.phone.tel}`}
                variant="primary"
                className="mt-5 w-full"
                icon="phone"
              >
                {site.phone.display}
              </Button>
              <Button
                href="/contact"
                variant="light"
                className="mt-3 w-full"
                iconRight="arrow"
              >
                Demander un devis
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {service.brandTag && <Brands compact filter={service.brandTag} />}

      <section className="border-t border-line bg-ice-dark/50 py-20 lg:py-24">
        <Container>
          <h2 className="font-display text-3xl text-azure-950">Autres services</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

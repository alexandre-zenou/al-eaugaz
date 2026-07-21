import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealStagger } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { services, site } from "@/lib/site";

const [featured, ...rest] = services;

/** Large featured tile (dark) — the emergency hero of the grid. */
function FeaturedTile() {
  return (
    <Link
      href={`/services/${featured.slug}`}
      data-stagger-item
      className="group relative col-span-2 flex flex-col justify-between overflow-hidden rounded-3xl bg-azure-950 p-7 text-white transition-all duration-300 hover:-translate-y-1 lg:row-span-2"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aqua-400/10 blur-2xl transition-colors duration-500 group-hover:bg-aqua-400/20" />
      <svg
        className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 text-aqua-400/15"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden
      >
        {[40, 70, 100].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} stroke="currentColor" strokeWidth="1" />
        ))}
      </svg>
      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full bg-aqua-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-aqua-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua-400/80" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-aqua-400" />
          </span>
          Certifié RGE
        </span>
        <span className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-azure-500 text-white">
          <Icon name={featured.icon} size={28} />
        </span>
        <h3 className="mt-5 font-display text-3xl font-bold lg:text-4xl">
          {featured.title}
        </h3>
        <p className="mt-3 max-w-md leading-relaxed text-white/70">
          {featured.intro.split(". ")[0]}.
        </p>
      </div>
      <ul className="relative mt-7 flex flex-wrap gap-x-5 gap-y-2">
        {featured.bullets.slice(0, 3).map((b) => (
          <li key={b} className="flex items-center gap-2 text-sm text-white/80">
            <Icon name="check" size={16} className="text-aqua-300" />
            {b}
          </li>
        ))}
      </ul>
      <span className="relative mt-7 inline-flex items-center gap-1.5 font-semibold text-aqua-300">
        En savoir plus
        <Icon name="arrow" size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function Tile({ service }: { service: (typeof services)[number] }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      data-stagger-item
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-ice-light p-6 transition-all duration-300 hover:-translate-y-1 hover:border-azure-300 hover:shadow-[0_22px_50px_-30px_rgba(28,69,173,0.5)]"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-azure-50 text-azure-600 transition-colors duration-300 group-hover:bg-azure-500 group-hover:text-white">
        <Icon name={service.icon} size={22} />
      </span>
      <h3 className="mt-4 font-display text-xl text-azure-950">{service.title}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{service.short}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-azure-700">
        En savoir plus
        <Icon name="arrow" size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

/** Closing CTA tile that completes the bento grid. */
function ContactTile() {
  return (
    <Link
      href="/contact"
      data-stagger-item
      className="group flex flex-col justify-between rounded-2xl border border-dashed border-azure-300 bg-azure-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-azure-500"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-azure-600">
        <Icon name="phone" size={22} />
      </span>
      <div className="mt-4">
        <h3 className="font-display text-xl text-azure-950">Un autre besoin ?</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-azure-900/70">
          Dites-nous tout — devis gratuit sous 24h.
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-azure-700">
          {site.phone.display}
          <Icon name="arrow" size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Nos services"
            title="Tous vos équipements énergétiques, une seule équipe."
            text="De l'installation d'une pompe à chaleur à l'entretien de votre chaudière gaz, en passant par la climatisation et la plomberie : un artisan certifié RGE & Professionnel du Gaz, joignable et qui garantit son travail."
            className="max-w-2xl"
          />
        </Reveal>
        <RevealStagger className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:auto-rows-[210px] [grid-auto-flow:row_dense]">
          <FeaturedTile />
          {rest.map((service) => (
            <Tile key={service.slug} service={service} />
          ))}
          <ContactTile />
        </RevealStagger>
      </Container>
    </section>
  );
}

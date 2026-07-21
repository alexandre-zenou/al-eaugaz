import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { nav, services, site, zones } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-azure-950 text-white/80">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + contact */}
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Artisan chauffagiste et plombier à Villiers-sur-Marne. Pompe à chaleur,
              chaudière gaz, climatisation et plomberie. Certifié RGE &amp; Professionnel
              du Gaz. Interventions dans le Val-de-Marne et l’est parisien.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Icon
                  name="pin"
                  size={17}
                  className="mt-0.5 shrink-0 text-aqua-400"
                />
                <span>
                  {site.address.street}, {site.address.postalCode}{" "}
                  {site.address.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${site.phone.tel}`}
                  className="flex items-center gap-2.5 text-white hover:text-aqua-300"
                >
                  <Icon name="phone" size={17} className="shrink-0 text-aqua-400" />
                  {site.phone.display}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="clock" size={17} className="shrink-0 text-aqua-400" />
                <span>{site.hours.emergency}</span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <FooterCol title="Services">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </FooterLink>
            ))}
          </FooterCol>

          {/* Zones */}
          <FooterCol title="Zones d’intervention">
            {zones.list.map((z) => (
              <li key={z} className="text-sm text-white/60">
                {z}
              </li>
            ))}
          </FooterCol>

          {/* Liens */}
          <FooterCol title="L’entreprise">
            {nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
            <FooterLink href="/mentions-legales">Mentions légales</FooterLink>
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Tous droits réservés.
          </p>
          <p>
            Confort thermique {site.address.city} {site.address.postalCode} · Certifié RGE &amp; PG · Devis gratuit
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-aqua-400">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-white/60 transition-colors hover:text-aqua-300"
      >
        {children}
      </Link>
    </li>
  );
}

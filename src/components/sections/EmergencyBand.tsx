import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

/** Slim full-width emergency call band — a plumber-specific conversion strip. */
export function EmergencyBand() {
  return (
    <section className="relative overflow-hidden bg-azure-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_140%_at_100%_50%,rgba(34,192,230,0.18),transparent_60%)]" />
      <Container className="relative flex flex-col items-center justify-between gap-5 py-6 sm:flex-row">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-aqua-400/15 text-aqua-300">
            <Icon name="bolt" size={24} />
          </span>
          <div>
            <p className="font-display text-lg font-semibold leading-tight text-white">
              Une panne de chauffage ? On est là.
            </p>
            <p className="text-sm text-white/65">
              Chaudière, PAC, climatisation, fuite — nous sommes joignables 7j/7 dans le Val-de-Marne.
            </p>
          </div>
        </div>
        <Button
          href={`tel:${site.phone.tel}`}
          variant="primary"
          size="lg"
          icon="phone"
          className="w-full shrink-0 sm:w-auto"
        >
          {site.phone.display}
        </Button>
      </Container>
    </section>
  );
}

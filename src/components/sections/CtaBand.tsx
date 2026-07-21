import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ctaBand, site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-azure-950 text-white">
      {/* Decorative aqua water-ripples */}
      <svg
        className="pointer-events-none absolute -left-32 top-1/2 h-[480px] w-[480px] -translate-y-1/2 text-aqua-400/15 motion-safe:animate-[ripple-drift_11s_ease-in-out_infinite]"
        viewBox="0 0 480 480"
        fill="none"
        aria-hidden
      >
        {[70, 130, 190, 240].map((r) => (
          <circle
            key={r}
            cx="240"
            cy="240"
            r={r}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_100%,rgba(34,192,230,0.12),transparent_55%)]" />

      <Container className="relative py-20 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-white">
            {ctaBand.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            {ctaBand.text}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href={`tel:${site.phone.tel}`}
              variant="primary"
              size="lg"
              icon="phone"
            >
              {site.phone.display}
            </Button>
            <Button href="/contact" variant="light" size="lg" iconRight="arrow">
              Demander un devis gratuit
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

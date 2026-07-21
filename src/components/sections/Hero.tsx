"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { ImageSwiper } from "@/components/ui/image-swiper";
import { hero, site, stats } from "@/lib/site";

gsap.registerPlugin(useGSAP);

const HERO_IMAGES = "/hero/1.jpg,/hero/2.jpg,/hero/3.jpg,/hero/4.jpg";

/** Wrap the accent word in a line with the azure→aqua highlight. */
function renderLine(line: string, accent: string) {
  if (!line.includes(accent)) return line;
  const [before, after] = line.split(accent);
  return (
    <>
      {before}
      <span className="bg-gradient-to-r from-azure-600 to-aqua-500 bg-clip-text text-transparent">
        {accent}
      </span>
      {after}
    </>
  );
}

const fmt = (n: number, d = 0) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

export function Hero() {
  const root = useRef<HTMLElement>(null);

  // Swiper card size adapts to viewport: bigger on desktop, mobile-safe on phones.
  const [card, setCard] = useState({ w: 360, h: 472 });
  useEffect(() => {
    const compute = () => {
      const vw = window.innerWidth;
      setCard(
        vw < 640
          ? { w: 290, h: 384 }
          : vw < 1024
            ? { w: 340, h: 444 }
            : { w: 360, h: 472 },
      );
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.8 },
        });
        tl.from(".hero-eyebrow", { autoAlpha: 0, y: 12, duration: 0.5 })
          .from(".hero-line", { yPercent: 110, stagger: 0.08, duration: 0.9 }, "-=0.2")
          .from(".hero-media", { autoAlpha: 0, scale: 0.96, duration: 1 }, "-=0.9")
          .from(".hero-sub", { autoAlpha: 0, y: 14 }, "-=0.7")
          .from(".hero-cta", { autoAlpha: 0, y: 14 }, "-=0.6")
          .from(".hero-pill", { autoAlpha: 0, y: 10, stagger: 0.05 }, "-=0.6")
          .from(".hero-chip", { autoAlpha: 0, y: 16, scale: 0.85, stagger: 0.12 }, "-=0.5")
          .from(".hero-stat", { autoAlpha: 0, y: 20, stagger: 0.08, duration: 0.7 }, "-=0.4");
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [".hero-eyebrow", ".hero-line", ".hero-media", ".hero-sub", ".hero-cta", ".hero-pill", ".hero-chip", ".hero-stat"],
          { autoAlpha: 1, y: 0, yPercent: 0, scale: 1 },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-gradient-to-b from-ice-light to-ice">
      <HeroBackground />

      <Container className="relative z-10 py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left: message */}
          <div>
            <p className="hero-eyebrow inline-flex items-center gap-2.5 rounded-full border border-azure-200 bg-azure-50/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-azure-700 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua-400/80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua-500" />
              </span>
              {hero.eyebrow}
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-bold leading-[1.0] text-azure-950">
              {hero.titleLines.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1">
                  <span className="hero-line block">
                    {renderLine(line, hero.accentWord)}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-sub mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {hero.subtitle}
            </p>

            <div className="hero-cta mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`tel:${site.phone.tel}`} variant="primary" size="lg" icon="phone">
                {site.phone.display}
              </Button>
              <Button href="/contact" variant="outline" size="lg" iconRight="arrow">
                Devis gratuit
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-2.5">
              <li className="hero-pill inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-2 text-sm font-medium text-ink/80 backdrop-blur-sm">
                <span className="flex gap-0.5 text-aqua-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" size={14} />
                  ))}
                </span>
                {site.rating.value} · {site.rating.count} avis
              </li>
              {["Devis gratuit", "Travail garanti"].map((t) => (
                <li
                  key={t}
                  className="hero-pill inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-2 text-sm font-medium text-ink/80 backdrop-blur-sm"
                >
                  <Icon name="check" size={15} className="text-azure-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: swipeable gallery of réalisations + floating proof chips */}
          <div className="flex flex-col items-center gap-5">
            <div className="hero-media relative">
              <ImageSwiper images={HERO_IMAGES} cardWidth={card.w} cardHeight={card.h} />

              {/* Rating chip — top left, overhanging */}
              <div className="hero-chip absolute -left-4 top-6 z-20 flex items-center gap-3 rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md">
                <span className="font-display text-2xl font-bold text-azure-950">
                  {site.rating.value}
                </span>
                <div>
                  <div className="flex gap-0.5 text-aqua-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon key={i} name="star" size={13} />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs text-muted">{site.rating.count} avis Google</p>
                </div>
              </div>

              {/* Response-time chip — bottom right, floating */}
              <div className="hero-chip absolute -right-4 bottom-8 z-20 flex items-center gap-3 rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md motion-safe:animate-[float-bob_5s_ease-in-out_infinite]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azure-50 text-azure-600">
                  <Icon name="clock" size={20} />
                </span>
                <div>
                  <p className="font-display text-lg font-bold leading-none text-azure-950">
                    &lt; 45 min
                  </p>
                  <p className="mt-1 text-xs text-muted">délai en urgence</p>
                </div>
              </div>
            </div>

            <p className="flex items-center gap-2 text-sm font-medium text-muted">
              <Icon name="arrow" size={15} className="-scale-x-100 text-azure-500" />
              Glissez pour voir nos réalisations
              <Icon name="arrow" size={15} className="text-azure-500" />
            </p>
          </div>
        </div>

        {/* Full-width stats ribbon */}
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => {
            const decimals = "decimals" in s ? (s as { decimals: number }).decimals : 0;
            const prefix = "prefix" in s ? String(s.prefix) : "";
            return (
              <div key={s.label} className="hero-stat bg-ice-light px-6 py-7">
                <dd className="font-display text-4xl font-bold text-azure-950 lg:text-5xl">
                  {prefix}
                  {fmt(s.value, decimals)}
                  {s.suffix}
                </dd>
                <dt className="mt-2 text-sm leading-snug text-muted">{s.label}</dt>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}

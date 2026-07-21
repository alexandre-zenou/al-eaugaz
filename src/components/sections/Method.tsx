"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { method } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Method() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".method-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: ".method-track",
              start: "top 65%",
              end: "bottom 70%",
              scrub: true,
            },
          },
        );
        gsap.from(".method-step", {
          autoAlpha: 0,
          x: -24,
          stagger: 0.14,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".method-track", start: "top 75%", once: true },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".method-step", ".method-progress"], {
          autoAlpha: 1,
          x: 0,
          scaleY: 1,
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="border-y border-line bg-ice-dark/40 py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <SectionHeading
            eyebrow={method.eyebrow}
            title={method.title}
            text="Un interlocuteur unique, du premier appel à la garantie. Pas de jargon, pas de mauvaise surprise."
          />
        </Reveal>

        {/* Vertical timeline */}
        <div className="method-track relative pl-16">
          {/* Track + scrubbed progress */}
          <div className="absolute left-[27px] top-3 bottom-3 w-px bg-line">
            <div className="method-progress h-full w-full origin-top bg-gradient-to-b from-azure-500 to-aqua-400" />
          </div>

          <ol className="space-y-10">
            {method.steps.map((step) => (
              <li key={step.n} className="method-step relative">
                <span className="absolute -left-16 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-ice-light font-display text-lg font-bold text-azure-600 shadow-sm">
                  {step.n}
                </span>
                <h3 className="font-display text-2xl text-azure-950">{step.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

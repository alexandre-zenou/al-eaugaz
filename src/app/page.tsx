import { Hero } from "@/components/sections/Hero";
import { EmergencyBand } from "@/components/sections/EmergencyBand";
import { Services } from "@/components/sections/Services";
import { Method } from "@/components/sections/Method";
import { Brands } from "@/components/sections/Brands";
import { Zones } from "@/components/sections/Zones";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema, faqSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={faqSchema()} />
      <Hero />
      <EmergencyBand />
      <Services />
      <Method />
      <Brands />
      <Zones />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}

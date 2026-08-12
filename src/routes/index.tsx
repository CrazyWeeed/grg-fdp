import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Diferenciais } from "@/components/site/Diferenciais";
import { Servicos } from "@/components/site/Servicos";
import { Processo } from "@/components/site/Processo";
import { Sobre } from "@/components/site/Sobre";
import { Galeria } from "@/components/site/Galeria";
import { Avaliacoes } from "@/components/site/Avaliacoes";
import { Faq } from "@/components/site/Faq";
import { Contacto, Footer } from "@/components/site/Contacto";

const title = "Garage Power PT — Oficina automóvel em Braga";
const description =
  "Oficina automóvel multimarca em Braga: mecânica geral, diagnóstico eletrónico, travões, suspensão e manutenção. Orçamento fechado antes de intervir.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoRepair",
          name: "Garage Power PT",
          description,
          areaServed: "Braga, Portugal",
          address: {
            "@type": "PostalAddress",
            streetAddress: "R. Nova do Couteiro 81",
            postalCode: "4705-103",
            addressLocality: "Braga",
            addressCountry: "PT",
          },
          telephone: "+351927103496",
          openingHours: ["Mo-Fr 09:00-19:00", "Sa 09:00-13:00"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background">
      <Nav />
      <main>
        <Hero />
        <Diferenciais />
        <Servicos />
        <Processo />
        <Sobre />
        <Galeria />
        <Avaliacoes />
        <Faq />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}

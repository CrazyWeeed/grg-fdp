import { Reveal } from "./Reveal";
import gal1 from "@/assets/gal-1.jpg";
import gal2 from "@/assets/gal-2.jpg";
import gal3 from "@/assets/gal-3.jpg";
import gal4 from "@/assets/gal-4.jpg";
import hero5 from "@/assets/hero-5.jpg";
import hero6 from "@/assets/hero-6.jpg";

const shots = [
  {
    src: gal4,
    alt: "Utilitário azul pronto a entregar ao cliente na oficina",
    caption: "Entrega",
    span: "md:col-span-7",
    ratio: "aspect-[16/11]",
  },
  {
    src: gal1,
    alt: "Instalação de amortecedor e mola de suspensão",
    caption: "Suspensão",
    span: "md:col-span-5",
    ratio: "aspect-[16/11]",
  },
  {
    src: hero5,
    alt: "Automóvel utilitário no elevador para troca de pneus",
    caption: "Pneus e elevador",
    span: "md:col-span-5",
    ratio: "aspect-[4/3]",
  },
  {
    src: gal2,
    alt: "Aperto de parafusos de roda com chave dinamométrica",
    caption: "Binário certo",
    span: "md:col-span-7",
    ratio: "aspect-[4/3]",
  },
  {
    src: gal3,
    alt: "Equipamento de carga de ar condicionado ligado a um automóvel",
    caption: "Ar condicionado",
    span: "md:col-span-6",
    ratio: "aspect-[3/2]",
  },
  {
    src: hero6,
    alt: "Vista geral da oficina Garage Power PT em Braga",
    caption: "A oficina",
    span: "md:col-span-6",
    ratio: "aspect-[3/2]",
  },
];

export function Galeria() {
  return (
    <section id="galeria" className="carbon-weave depth-dark relative bg-carbon py-28 md:py-40">
      <div className="section-seam" aria-hidden />
      <div className="relative z-[2] mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-ignition">Galeria</p>
            <h2 className="font-display mt-8 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.015em] uppercase">
              Trabalho feito
              <span className="block text-ignition">à vista de todos.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="max-w-xs text-[0.9rem] leading-[1.9] text-muted-foreground">
              Intervenções reais, equipamento real. Uma oficina que se pode
              mostrar é uma oficina em que se pode confiar.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-5 md:mt-28 md:grid-cols-12 md:gap-6">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={120 + i * 100} className={s.span}>
              <figure className="img-breathe group relative overflow-hidden border border-border shadow-soft">
                <div className={s.ratio}>
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={1600}
                    height={1200}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian/90 via-obsidian/10 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-95"
                  aria-hidden
                />
                <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 p-6">
                  <span className="block h-[2px] w-6 bg-ignition transition-all duration-500 group-hover:w-10" />
                  <span className="font-display text-[0.95rem] font-semibold tracking-[0.16em] uppercase">
                    {s.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Reveal, useParallax } from "./Reveal";
import oficinaAsset from "@/assets/oficina-real.jpg.asset.json";
import mecanico from "@/assets/mecanico.jpg";

const stats = [
  ["30 anos", "De mecânica, desde os 8"],
  ["Multimarca", "Todas as marcas"],
  ["Braga", "R. Nova do Couteiro"],
];

export function Sobre() {
  const parallax = useParallax<HTMLImageElement>(44);

  return (
    <section id="sobre" className="tech-grid depth-ignite relative bg-obsidian py-28 md:py-40">
      <div className="section-seam" aria-hidden />
      <div className="relative z-[2] mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="grid gap-20 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-5 lg:pt-12">
            <Reveal>
              <p className="eyebrow text-ignition">A Oficina</p>
            </Reveal>
            <Reveal delay={110}>
              <h2 className="font-display mt-8 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.015em] uppercase">
                Trinta anos de mecânica
                <span className="block text-ignition">desde os 8 anos de idade.</span>
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-12 max-w-md space-y-7 text-[0.92rem] leading-[2] text-muted-foreground">
                <p>
                  Tudo começou numa oficina, aos 8 anos, a passar ferramentas e
                  a ouvir motores. Trinta anos depois, essa mesma prática do dia
                  a dia é o que está por trás de cada reparação feita na Garage
                  Power PT, em Braga.
                </p>
                <p>
                  Não é uma garagem de supercarros — é a oficina de bairro onde
                  o Golf, o Clio, o 3008 ou a carrinha de trabalho são tratados
                  com o mesmo cuidado. Explicamos sempre o que vamos fazer,
                  quanto custa e porquê, em linguagem clara.
                </p>
              </div>
            </Reveal>


            <Reveal delay={320}>
              <dl className="mt-16 grid max-w-md grid-cols-3 gap-7 border-t border-border pt-9">
                {stats.map(([n, label]) => (
                  <div key={label}>
                    <dt className="font-display text-[0.95rem] font-bold tracking-[0.06em] uppercase text-ignition">
                      {n}
                    </dt>
                    <dd className="mt-2 text-[0.68rem] leading-relaxed tracking-[0.12em] uppercase text-muted-foreground">
                      {label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-5 md:gap-7">
              <Reveal className="col-span-9 col-start-4 lg:col-span-8 lg:col-start-5">
                <figure className="img-breathe relative aspect-[4/3] overflow-hidden border border-border shadow-feature">
                  <img
                    ref={parallax}
                    src={oficinaAsset.url}
                    alt="Interior da oficina Garage Power PT em Braga com iluminação hexagonal"
                    width={1360}
                    height={1020}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </Reveal>
              <Reveal delay={180} className="col-span-8 -mt-20 lg:col-span-6 lg:-mt-32">
                <figure className="img-breathe relative aspect-[4/5] overflow-hidden border border-border shadow-lift">
                  <img
                    src={mecanico}
                    alt="Mecânico responsável da Garage Power PT na oficina em Braga"
                    width={1000}
                    height={1250}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </figure>
                <figcaption className="mt-5 max-w-[19rem] text-[0.82rem] leading-[1.8] text-muted-foreground">
                  <span className="mr-2 text-ignition">—</span>
                  Trinta anos de oficina não se aprendem num manual. O trabalho
                  bem feito nota-se meses depois, não no dia da entrega.
                </figcaption>
              </Reveal>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

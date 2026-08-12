import { Reveal, useParallax } from "./Reveal";
import detailTools from "@/assets/detail-tools.jpg";

const steps = [
  {
    n: "01",
    title: "Contacto e marcação",
    body: "Fala connosco por telefone ou WhatsApp e descreve o sintoma. Marcamos hora — o carro não fica à espera de vez.",
  },
  {
    n: "02",
    title: "Receção e diagnóstico",
    body: "Recebemos o veículo, confirmamos a queixa e fazemos o diagnóstico. Ligamos a máquina antes de mexer em qualquer peça.",
  },
  {
    n: "03",
    title: "Orçamento aprovado",
    body: "Enviamos o valor por escrito, com peças e mão de obra discriminadas. Só avançamos depois do seu OK.",
  },
  {
    n: "04",
    title: "Execução e controlo",
    body: "Intervenção feita com binários de fábrica, seguida de verificação final e, quando necessário, teste em estrada.",
  },
  {
    n: "05",
    title: "Entrega com registo",
    body: "Explicamos o que foi feito, entregamos o registo da intervenção e indicamos o próximo ponto de manutenção.",
  },
];

export function Processo() {
  const parallax = useParallax<HTMLImageElement>(52);

  return (
    <section id="processo" className="machined depth-dark relative bg-carbon py-28 md:py-40">
      <div className="section-seam" aria-hidden />
      <div className="relative z-[2] mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="grid gap-20 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-ignition">Processo</p>
              <h2 className="font-display mt-8 text-[clamp(2.1rem,4.3vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.015em] uppercase">
                Cinco passos
                <span className="block text-ignition">sem zonas cinzentas.</span>
              </h2>
              <p className="mt-9 max-w-sm text-[0.9rem] leading-[1.95] text-muted-foreground">
                O que separa uma oficina de confiança de uma oficina qualquer não
                é a ferramenta — é o método. Este é o nosso, do princípio ao fim.
              </p>
            </Reveal>
            <Reveal delay={220} className="mt-14 hidden lg:block">
              <figure className="img-breathe aspect-[4/5] overflow-hidden border border-border shadow-lift">
                <img
                  ref={parallax}
                  src={detailTools}
                  alt="Conjunto de chaves dinamométricas e caixas sobre superfície escura"
                  width={1200}
                  height={1500}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative border-l border-border pl-8 md:pl-12">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={140 + i * 120} as="li" className="group relative block pb-14 last:pb-0">
                  <span
                    className="absolute top-2 -left-[calc(2rem+1px)] block h-3 w-3 -translate-x-1/2 border-2 border-ignition bg-carbon transition-all duration-500 group-hover:bg-ignition md:-left-[calc(3rem+1px)]"
                    aria-hidden
                  />
                  <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                    <span className="numeral text-[2.4rem] transition-colors duration-500 group-hover:text-ignition/25">
                      {s.n}
                    </span>
                    <h3 className="font-display text-[1.5rem] leading-tight font-bold tracking-[0.01em] uppercase md:text-[1.8rem]">
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-xl text-[0.92rem] leading-[2] text-muted-foreground">
                    {s.body}
                  </p>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={420}>
              <blockquote className="font-display mt-16 max-w-2xl border-l-2 border-ignition pl-7 text-[1.35rem] leading-[1.45] font-medium tracking-[0.01em] uppercase md:text-[1.6rem]">
                “Se não sabemos explicar a avaria, não a cobramos.”
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

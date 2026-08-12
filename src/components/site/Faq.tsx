import { useState } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "Trabalham com todas as marcas?",
    a: "Sim. Somos uma oficina multimarca com equipamento de diagnóstico compatível com a generalidade das marcas europeias e asiáticas, em veículos a gasolina, diesel e híbridos.",
  },
  {
    q: "Fazer a manutenção aqui faz perder a garantia do carro?",
    a: "Não. A legislação europeia permite fazer a manutenção numa oficina independente sem perder a garantia do construtor, desde que se respeite o plano de revisões e se usem peças de qualidade equivalente — é exactamente o que fazemos, com registo escrito.",
  },
  {
    q: "Como é feito o orçamento?",
    a: "Depois de recebermos o veículo e confirmarmos a avaria, enviamos um orçamento com peças e mão de obra discriminadas. Só começamos o trabalho depois da sua aprovação e, se aparecer algo pelo caminho, contactamos antes de avançar.",
  },
  {
    q: "Preciso de marcação prévia?",
    a: "É preferível. Com marcação garantimos hora e reduzimos o tempo de imobilização. Para avarias urgentes, ligue — tentamos sempre encaixar no próprio dia.",
  },
  {
    q: "O carro fica quanto tempo na oficina?",
    a: "Um serviço de manutenção corrente fica pronto no próprio dia. Intervenções maiores, como distribuição ou embraiagem, dependem da disponibilidade de peça — indicamos o prazo na aprovação do orçamento.",
  },
  {
    q: "Dão garantia do trabalho?",
    a: "Sim. Damos garantia sobre a mão de obra e sobre as peças aplicadas. Se surgir alguma questão relacionada com a intervenção, o carro volta à oficina e resolvemos.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="tech-grid depth-dark relative bg-carbon py-28 md:py-40">
      <div className="section-seam" aria-hidden />
      <div className="relative z-[2] mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-ignition">Perguntas</p>
            <h2 className="font-display mt-8 text-[clamp(2.1rem,4.3vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.015em] uppercase">
              Antes de
              <span className="block text-ignition">nos deixar o carro.</span>
            </h2>
            <p className="mt-9 max-w-xs text-[0.9rem] leading-[1.95] text-muted-foreground">
              Se a sua dúvida não estiver aqui, ligue-nos. Respondemos no próprio
              dia útil.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={140 + i * 80}>
                  <div className="border-b border-border">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-start justify-between gap-8 py-7 text-left"
                    >
                      <span
                        className={cn(
                          "font-display text-[1.1rem] leading-snug font-semibold tracking-[0.02em] uppercase transition-colors duration-400 md:text-[1.3rem]",
                          isOpen ? "text-ignition" : "text-foreground group-hover:text-ignition/85",
                        )}
                      >
                        {f.q}
                      </span>
                      <span className="relative mt-2.5 block h-3 w-3 shrink-0 text-ignition">
                        <span className="absolute top-1/2 left-0 h-[2px] w-3 bg-current" />
                        <span
                          className={cn(
                            "absolute top-1/2 left-0 h-[2px] w-3 bg-current transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            isOpen ? "rotate-0" : "rotate-90",
                          )}
                        />
                      </span>
                    </button>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-8 text-[0.92rem] leading-[2] text-muted-foreground">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

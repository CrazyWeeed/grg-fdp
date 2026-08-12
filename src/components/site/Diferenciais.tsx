import { Reveal } from "./Reveal";

const items = [
  {
    n: "01",
    title: "Diagnóstico antes de peça",
    body: "Equipamento de diagnóstico multimarca. Lemos o erro, validamos a causa e só depois propomos a intervenção. Nunca substituímos por tentativa.",
  },
  {
    n: "02",
    title: "Orçamento fechado",
    body: "Recebe o valor por escrito antes de começarmos. Se aparecer algo pelo caminho, ligamos primeiro. Sem surpresas na fatura.",
  },
  {
    n: "03",
    title: "Peças de origem ou equivalentes",
    body: "Trabalhamos com fornecedores certificados. Sabe sempre que marca de peça entra no seu carro e porquê.",
  },
  {
    n: "04",
    title: "Prazos que se cumprem",
    body: "Marcação com hora. Informamos o estado do trabalho e a hora de levantamento. O seu tempo também conta.",
  },
  {
    n: "05",
    title: "Registo de intervenção",
    body: "Cada serviço fica documentado: o que foi feito, que peças entraram e o que deve ser vigiado na próxima revisão.",
  },
  {
    n: "06",
    title: "Garantia no trabalho",
    body: "Cobrimos mão de obra e peça aplicada. Se algo não ficar bem, volta à oficina e resolvemos.",
  },
];

export function Diferenciais() {
  return (
    <section
      id="diferenciais"
      className="tech-grid depth-dark relative bg-carbon py-28 md:py-40"
    >
      <div className="section-seam" aria-hidden />
      <div className="relative z-[2] mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-ignition">Diferenciais</p>
            <h2 className="font-display mt-8 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.015em] uppercase">
              Porque é que o carro
              <span className="block text-ignition">volta cá.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="max-w-xs text-[0.9rem] leading-[1.9] text-muted-foreground">
              Seis compromissos que definem como trabalhamos em Braga — e que se
              cumprem em todos os veículos que entram na oficina.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden border border-border bg-border md:mt-28 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.n} delay={140 + i * 90}>
              <article className="group relative h-full bg-carbon p-8 transition-colors duration-600 hover:bg-steel md:p-11">
                <span
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-ignition transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  aria-hidden
                />
                <p className="numeral text-[3.2rem] transition-all duration-600 group-hover:text-ignition/15">
                  {item.n}
                </p>
                <h3 className="font-display mt-7 text-[1.35rem] leading-tight font-semibold tracking-[0.01em] uppercase">
                  {item.title}
                </h3>
                <p className="mt-5 text-[0.88rem] leading-[1.95] text-muted-foreground">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

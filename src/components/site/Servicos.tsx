import { Reveal } from "./Reveal";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";

const services = [
  {
    n: "I",
    title: "Mecânica Geral",
    sub: "Motor · Distribuição · Embraiagem",
    image: hero2,
    alt: "Motor turbo a ser intervencionado por um mecânico",
    body: "Do serviço de rotina à intervenção pesada. Correias e correntes de distribuição, embraiagens, bombas de água, juntas e reparação de motor com montagem em binário.",
    points: [
      "Substituição de kit de distribuição",
      "Embraiagem e volante bimassa",
      "Reparação e revisão de motor",
    ],
  },
  {
    n: "II",
    title: "Diagnóstico Eletrónico",
    sub: "Multimarca · Leitura e teste real",
    image: hero4,
    alt: "Técnico a executar diagnóstico eletrónico num automóvel",
    body: "Ligamos, lemos e interpretamos. Avarias intermitentes, luzes de avaria no painel, sensores e sistemas de injeção — validados com teste em estrada quando é preciso.",
    points: [
      "Leitura e apagamento de erros",
      "Testes de atuadores e sensores",
      "Relatório escrito da avaria",
    ],
  },
  {
    n: "III",
    title: "Travagem e Suspensão",
    sub: "Segurança · Direção e conforto",
    image: hero3,
    alt: "Substituição de disco e pinça de travão",
    body: "Discos, pastilhas, tambores, amortecedores, braços e rótulas. Trabalho verificado no fim, porque a diferença sente-se ao primeiro travão a fundo.",
    points: [
      "Discos e pastilhas de qualidade",
      "Amortecedores e apoios",
      "Verificação de folgas e geometria",
    ],
  },
];

const outros = [
  "Mudança de óleo e filtros",
  "Revisão programada de marca",
  "Pneus, equilibragem e alinhamento",
  "Ar condicionado e carga de gás",
  "Escape e catalisador",
  "Baterias e sistema de carga",
  "Pré-inspeção e apoio à IPO",
  "Iluminação e eletricidade auto",
];

export function Servicos() {
  return (
    <section
      id="servicos"
      className="carbon-weave depth-ignite relative bg-obsidian py-28 md:py-40"
    >
      <div className="section-seam" aria-hidden />
      <div className="relative z-[2] mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-ignition">Serviços</p>
            <h2 className="font-display mt-8 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.015em] uppercase">
              Tudo o que o seu carro
              <span className="block text-ignition">precisa, num só sítio.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="max-w-xs text-[0.9rem] leading-[1.9] text-muted-foreground">
              Trabalhamos todas as marcas, a gasolina, diesel e híbridos. Cada
              serviço leva orçamento escrito antes de avançar.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-3 lg:gap-8">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={260 + i * 160}
              className={i === 1 ? "lg:mt-14" : i === 2 ? "lg:mt-7" : undefined}
            >
              <article className="card-pad card-quiet group flex h-full flex-col border border-border bg-steel/50 backdrop-blur-[2px] hover:border-ignition/40 hover:bg-steel">
                <div className="img-breathe relative aspect-[5/4] overflow-hidden shadow-soft">
                  <img
                    src={s.image}
                    alt={s.alt}
                    width={1920}
                    height={1200}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-0 left-0 bg-ignition px-3 py-1.5 font-display text-xs font-bold tracking-[0.2em] text-primary-foreground">
                    {s.n}
                  </span>
                </div>
                <h3 className="font-display mt-8 text-[1.65rem] leading-tight font-bold tracking-[0.01em] uppercase">
                  {s.title}
                </h3>
                <p className="eyebrow mt-3 text-ignition">{s.sub}</p>
                <p className="mt-6 text-[0.88rem] leading-[1.95] text-muted-foreground">{s.body}</p>
                <ul className="mt-9 space-y-4 border-t border-border pt-7">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-[0.83rem] leading-[1.6] text-foreground/80"
                    >
                      <span className="icon-slot">
                        <span className="h-[2px] w-4 bg-ignition" />
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className="link-quiet mt-auto self-start pt-10 text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-foreground/80 hover:text-foreground"
                >
                  Pedir orçamento
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-20 border-t border-border pt-12">
            <p className="eyebrow text-muted-foreground">Também fazemos</p>
            <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {outros.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-3 text-[0.88rem] leading-[1.6] text-foreground/75"
                >
                  <span className="icon-slot">
                    <span className="h-[2px] w-3 bg-ignition/80" />
                  </span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

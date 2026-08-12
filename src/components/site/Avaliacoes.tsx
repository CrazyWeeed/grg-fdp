import { Reveal } from "./Reveal";

const GOOGLE_URL = "https://www.google.com/maps/search/?api=1&query=Garage+Power+PT+Braga";

function Stars({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`${className} fill-ignition`}>
          <path d="M10 1.6l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </div>
  );
}

const points = [
  ["5,0", "Classificação média no Google"],
  ["68+", "Avaliações de clientes reais"],
  ["100%", "Avaliações verificadas pelo Google"],
];

export function Avaliacoes() {
  return (
    <section
      id="avaliacoes"
      className="machined depth-ignite relative bg-obsidian py-28 md:py-40"
    >
      <div className="section-seam" aria-hidden />
      <div className="relative z-[2] mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-ignition">Avaliações</p>
            </Reveal>
            <Reveal delay={110}>
              <h2 className="font-display mt-8 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.015em] uppercase">
                Quem nos entrega
                <span className="block text-ignition">a chave.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-10 max-w-md text-[0.92rem] leading-[2] text-muted-foreground">
                Não escrevemos testemunhos. As avaliações da Garage Power PT
                estão todas no Google, escritas pelos próprios clientes e
                verificadas por eles — pode lê-las na íntegra a qualquer
                momento.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={160}>
              <div className="card-pad border border-border bg-steel/60 shadow-feature">
                <div className="flex flex-wrap items-center gap-5">
                  <span className="font-display text-[3.4rem] leading-none font-bold text-ignition">
                    5,0
                  </span>
                  <div>
                    <Stars />
                    <p className="mt-2 text-[0.68rem] tracking-[0.16em] uppercase text-muted-foreground">
                      Cerca de 68 avaliações no Google
                    </p>
                  </div>
                </div>

                <dl className="mt-12 grid gap-8 border-t border-border pt-9 sm:grid-cols-3">
                  {points.map(([n, label]) => (
                    <div key={label}>
                      <dt className="font-display text-[1.1rem] font-bold tracking-[0.04em] uppercase">
                        {n}
                      </dt>
                      <dd className="mt-2 text-[0.68rem] leading-relaxed tracking-[0.12em] uppercase text-muted-foreground">
                        {label}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={GOOGLE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ignite mt-12 inline-block px-9 py-4 text-[0.72rem] tracking-[0.24em] uppercase"
                >
                  Ver avaliações no Google
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

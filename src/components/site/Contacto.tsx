import { useState } from "react";
import { Reveal } from "./Reveal";
import logoAsset from "@/assets/logo.jpg.asset.json";

const fieldClass =
  "w-full border-b border-border bg-transparent pt-3 pb-3 text-[0.95rem] text-foreground transition-all duration-400 placeholder:text-muted-foreground/55 focus:border-ignition focus:outline-none";

const labelClass = "eyebrow text-muted-foreground";

const servicos = [
  "Manutenção / Revisão",
  "Diagnóstico de avaria",
  "Travões",
  "Suspensão",
  "Distribuição / Embraiagem",
  "Pneus e alinhamento",
  "Ar condicionado",
  "Outro",
];

const urgencias = ["Sem pressa", "Esta semana", "Urgente"];

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`border px-5 py-2.5 text-[0.76rem] font-semibold tracking-[0.06em] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ignition ${
        active
          ? "border-ignition bg-ignition/15 text-foreground shadow-ignition"
          : "border-border text-muted-foreground hover:-translate-y-0.5 hover:border-ignition/60 hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

export function Contacto() {
  const [sent, setSent] = useState(false);
  const [servico, setServico] = useState(servicos[0]!);
  const [urgencia, setUrgencia] = useState(urgencias[0]!);

  return (
    <section
      id="contacto"
      className="carbon-weave depth-ignite relative bg-obsidian py-28 md:py-40"
    >
      <div className="section-seam" aria-hidden />
      <div className="relative z-[2] mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="grid gap-20 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-ignition">Contacto</p>
              <h2 className="font-display mt-8 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.015em] uppercase">
                Entregue o carro
                <span className="block text-ignition">a quem percebe.</span>
              </h2>
              <p className="mt-9 max-w-sm text-[0.9rem] leading-[1.95] text-muted-foreground">
                Ligue, mande mensagem ou deixe os dados do veículo ao lado.
                Respondemos com marcação e estimativa no próprio dia útil.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-pad card-quiet mt-14 border border-border bg-steel/60 shadow-soft hover:border-ignition/40 hover:bg-steel">
                <p className="font-display text-[1.35rem] leading-none font-bold tracking-[0.04em] uppercase">
                  Fale connosco agora
                </p>

                <a
                  href="tel:+351927103496"
                  className="btn-ignite mt-8 flex items-center justify-center px-8 py-4 text-[0.7rem] tracking-[0.24em] uppercase"
                >
                  Ligar +351 927 103 496
                </a>
                <a
                  href="https://wa.me/351927103496?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20servi%C3%A7o%20na%20Garage%20Power%20PT."
                  target="_blank"
                  rel="noreferrer"
                  className="btn-wash mt-4 flex items-center justify-center border-2 border-foreground/30 px-8 py-4 text-[0.7rem] tracking-[0.24em] uppercase text-foreground hover:border-foreground hover:text-obsidian"
                >
                  <span className="relative z-10">Agendar por WhatsApp</span>
                  <span className="btn-wash-fill bg-foreground" />
                </a>

                <dl className="mt-10 space-y-6 border-t border-border pt-8 text-[0.9rem]">
                  {[
                    ["Morada", "R. Nova do Couteiro 81, 4705-103 Braga"],
                    ["Telefone", "+351 927 103 496"],
                    ["Horário", "Seg – Sex · 09h00 – 19h00"],
                    ["Sábado", "09h00 – 13h00"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6">
                      <dt className="shrink-0 text-[0.66rem] tracking-[0.2em] uppercase text-muted-foreground">
                        {k}
                      </dt>
                      <dd className="text-right text-foreground/90">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-8 hidden overflow-hidden border border-border shadow-soft lg:block">
                <iframe
                  title="Mapa da Garage Power PT em Braga"
                  src="https://www.google.com/maps?q=R.%20Nova%20do%20Couteiro%2081%2C%204705-103%20Braga%2C%20Portugal&output=embed"
                  width="100%"
                  height="260"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full grayscale-[0.7] contrast-[1.1] transition-all duration-700 hover:grayscale-0"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={120}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="card-pad border border-border bg-steel/50 shadow-lift lg:ml-auto lg:w-[92%]"
              >
                <p className="font-display text-[1.45rem] leading-none font-bold tracking-[0.04em] uppercase">
                  Pedido de marcação
                </p>
                <p className="mt-4 text-[0.86rem] leading-[1.8] text-muted-foreground">
                  Quanto mais detalhe der sobre o veículo, mais rigorosa é a
                  estimativa.
                </p>

                <div className="mt-10 grid gap-9 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelClass}>Nome</span>
                    <input required name="nome" placeholder="O seu nome" className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Telefone</span>
                    <input
                      required
                      name="telefone"
                      placeholder="+351"
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Marca e modelo</span>
                    <input
                      name="veiculo"
                      placeholder="Ex.: Volkswagen Golf VII"
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Ano / Combustível</span>
                    <input
                      name="ano"
                      placeholder="Ex.: 2016 · Diesel"
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Matrícula</span>
                    <input name="matricula" placeholder="00-AA-00" className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Quilómetros</span>
                    <input
                      name="kms"
                      inputMode="numeric"
                      placeholder="Ex.: 148 000"
                      className={fieldClass}
                    />
                  </label>
                </div>

                <fieldset className="mt-11">
                  <legend className={labelClass}>Serviço pretendido</legend>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {servicos.map((t) => (
                      <Chip key={t} active={servico === t} onClick={() => setServico(t)}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                  <input type="hidden" name="servico" value={servico} />
                </fieldset>

                <fieldset className="mt-11">
                  <legend className={labelClass}>Urgência</legend>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {urgencias.map((t) => (
                      <Chip key={t} active={urgencia === t} onClick={() => setUrgencia(t)}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                  <input type="hidden" name="urgencia" value={urgencia} />
                </fieldset>

                <label className="mt-11 block">
                  <span className={labelClass}>Descrição do sintoma</span>
                  <textarea
                    name="mensagem"
                    rows={4}
                    maxLength={1000}
                    placeholder="Ruídos, luzes no painel, quando acontece, há quanto tempo…"
                    className={`${fieldClass} resize-none`}
                  />
                </label>

                <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
                  <p className="max-w-[17rem] text-[0.72rem] leading-relaxed text-muted-foreground">
                    Os seus dados servem apenas para preparar a marcação.
                  </p>
                  <button
                    type="submit"
                    className="btn-ignite px-9 py-4 text-[0.72rem] tracking-[0.24em] uppercase"
                  >
                    {sent ? "Recebido — obrigado" : "Enviar pedido"}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="machined relative border-t border-border bg-obsidian py-16 md:py-20">
      <div className="mx-auto max-w-[92rem] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-10 border-b border-border pb-12 md:flex-row md:items-end">
          <div className="flex items-center gap-5">
            <img
              src={logoAsset.url}
              alt="Logótipo Garage Power PT"
              width={120}
              height={120}
              loading="lazy"
              className="h-16 w-16 object-contain mix-blend-screen"
            />
            <div>
              <p className="font-display text-2xl leading-none font-bold tracking-[0.08em] uppercase">
                Garage <span className="text-ignition">Power</span> PT
              </p>
              <p className="eyebrow mt-2.5 text-muted-foreground">
                Oficina Automóvel · Braga, Portugal
              </p>
            </div>
          </div>
          <div className="text-[0.88rem] leading-[1.9] text-muted-foreground md:text-right">
            <p>R. Nova do Couteiro 81, 4705-103 Braga</p>
            <a
              href="tel:+351927103496"
              className="link-quiet mt-1 inline-block font-semibold text-foreground"
            >
              +351 927 103 496
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-8 text-[0.72rem] tracking-[0.12em] text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Garage Power PT</p>
          <p>Livro de Reclamações · Política de Privacidade</p>
        </div>
      </div>
    </footer>
  );
}

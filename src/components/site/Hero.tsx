import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import heroLogo from "@/assets/hero-logo.png";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";
import hero5 from "@/assets/hero-5.jpg";
import hero6 from "@/assets/hero-6.jpg";

const slides = [
  {
    src: heroLogo,
    alt: "Leão coroado com logo da Garage Power PT na oficina",
    phrase: "Garage Power PT — oficina automóvel em Braga.",
  },
  {
    src: hero2,
    alt: "Mecânico da Garage Power PT a trabalhar no motor de um automóvel na oficina",
    phrase: "Trinta anos de mecânica. Começou aos 8 anos.",
  },
  {
    src: hero5,
    alt: "Automóvel utilitário elevado no elevador de duas colunas da oficina",
    phrase: "Cada carro sobe ao elevador com um plano definido.",
  },
  {
    src: hero3,
    alt: "Substituição de disco e pastilhas de travão num automóvel ligeiro",
    phrase: "Travagem é segurança — nunca é um extra.",
  },
  {
    src: hero4,
    alt: "Diagnóstico eletrónico com equipamento OBD ligado ao automóvel",
    phrase: "Diagnosticamos antes de substituir. Sempre.",
  },
  {
    src: hero1,
    alt: "Mudança de óleo de motor com óleo novo a ser vertido",
    phrase: "Manutenção feita a horas custa sempre menos.",
  },
  {
    src: hero6,
    alt: "Interior da oficina Garage Power PT em Braga com iluminação hexagonal",
    phrase: "Oficina limpa, organizada e equipada. Isso nota-se.",
  },
];

const DURATION = 6200;

export function Hero() {
  const [index, setIndex] = useState(0);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => clearInterval(id);
  }, []);

  /* Parallax discreto: a imagem desce devagar, o conteúdo sobe. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(0, ${(y * 0.14).toFixed(2)}px, 0)`;
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(0, ${(y * -0.05).toFixed(2)}px, 0)`;
        contentRef.current.style.opacity = String(Math.max(0, 1 - y / 680));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[640px] w-full overflow-hidden bg-obsidian lg:h-[94svh] lg:max-h-[980px]"
    >
      <div
        ref={layerRef}
        className="absolute inset-x-0 -top-[8%] -bottom-[8%] will-change-transform"
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1800ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={1920}
              height={1200}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              className={cn(
                "h-full w-full transition-transform ease-linear",
                "contain" in slide && slide.contain
                  ? "bg-obsidian object-contain p-10 md:p-20"
                  : "object-cover",
                i === index ? "scale-[1.08] duration-[8500ms]" : "scale-100 duration-0",
              )}
            />
          </div>
        ))}
      </div>

      {/* Scrim cinematográfico */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.09 0.002 264 / 0.86) 0%, oklch(0.09 0.002 264 / 0.52) 34%, oklch(0.09 0.002 264 / 0.62) 66%, oklch(0.09 0.002 264 / 0.94) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 80% at 82% 14%, oklch(0.575 0.229 27.5 / 0.20) 0%, transparent 60%)",
        }}
      />
      <div className="machined absolute inset-0" />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex h-full max-w-[92rem] flex-col justify-end px-6 pt-64 pb-14 will-change-transform md:px-12 md:pb-16 lg:pt-64"
      >
        <div className="max-w-4xl">
          <p
            className="eyebrow mb-6 animate-[fade-in_1.3s_cubic-bezier(0.22,1,0.36,1)_both] text-ignition drop-shadow-lg"
            style={{ animationDelay: "180ms" }}
          >
            Braga · Portugal
          </p>
          <h1
            className="font-display animate-[fade-in_1.4s_cubic-bezier(0.22,1,0.36,1)_both] text-[clamp(2.07rem,5.4vw,4.41rem)] leading-[0.95] font-bold tracking-[-0.015em] uppercase drop-shadow-xl"
            style={{ animationDelay: "320ms" }}
          >
            Performance, confiança
            <span className="block text-ignition">e qualidade</span>
            <span className="block text-foreground">para o seu veículo.</span>
          </h1>
          <p
            className="mt-8 max-w-xl animate-[fade-in_1.4s_cubic-bezier(0.22,1,0.36,1)_both] text-[1rem] leading-[1.85] text-foreground/85 drop-shadow-lg"
            style={{ animationDelay: "540ms" }}
          >
            Mecânica geral, diagnóstico eletrónico, travagem, suspensão e
            manutenção programada. Entrega o carro e fica em boas mãos — com
            orçamento fechado antes de qualquer intervenção.
          </p>
          <div
            className="mt-10 flex animate-[fade-in_1.4s_cubic-bezier(0.22,1,0.36,1)_both] flex-wrap items-center gap-5"
            style={{ animationDelay: "720ms" }}
          >
            <a
              href="#contacto"
              className="btn-ignite px-9 py-4 text-[0.72rem] tracking-[0.24em] uppercase"
            >
              Agendar Serviço
            </a>
            <a
              href="tel:+351927103496"
              className="btn-wash border-2 border-foreground/30 px-9 py-4 text-[0.72rem] tracking-[0.24em] uppercase text-foreground hover:border-foreground hover:text-obsidian"
            >
              <span className="relative z-10">Ligar Agora</span>
              <span className="btn-wash-fill bg-foreground" />
            </a>
          </div>
        </div>

        {/* Slide rail */}
        <div className="mt-10 flex items-end justify-between gap-8 border-t border-border pt-6">
          <div className="flex items-center gap-3">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Ver imagem ${i + 1}`}
                onClick={() => setIndex(i)}
                className="group py-3"
              >
                <span
                  className={cn(
                    "block h-[2px] transition-all duration-500",
                    i === index
                      ? "w-14 bg-ignition"
                      : "w-7 bg-foreground/25 group-hover:bg-foreground/70",
                  )}
                />
              </button>
            ))}
          </div>
          <p
            key={index}
            className="hidden max-w-md animate-[fade-in_1.2s_cubic-bezier(0.22,1,0.36,1)_both] text-right text-[0.95rem] leading-[1.7] font-medium text-foreground/60 sm:block"
          >
            {slides[index]?.phrase}
          </p>
        </div>
      </div>
    </section>
  );
}

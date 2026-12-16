import { ArrowRight, Wrench } from 'lucide-react';
import { HERO_PILLARS } from '../data/siteContent';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-graphite-800 bg-graphite-950 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      <div
        className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-graphite-900/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-sm border border-graphite-700 bg-graphite-900/90 px-3 py-1.5">
              <span
                className="h-2 w-2 rounded-full bg-accent-500"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#D1D5DB] uppercase">
                Projeto demonstrativo • Empresa fictícia
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F4F5F7] sm:text-5xl lg:text-[3.35rem]">
              Precisão técnica e{' '}
              <span className="text-accent-500">confiança real</span> na
              manutenção do seu veículo.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B2BAC6] sm:text-lg">
              Na Oficina Vértice, cada atendimento combina diagnóstico
              criterioso, organização de oficina e orçamento transparente antes
              de qualquer intervenção — para você rodar com segurança e
              previsibilidade.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent-500 px-6 py-3.5 text-sm font-semibold text-graphite-950 transition-colors hover:bg-accent-400"
              >
                Solicitar orçamento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-graphite-700 bg-graphite-900 px-6 py-3.5 text-sm font-semibold text-[#F4F5F7] transition-colors hover:border-graphite-600 hover:bg-graphite-800"
              >
                <Wrench className="h-4 w-4 text-accent-400" aria-hidden="true" />
                Conheça nossos serviços
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-lg border border-graphite-700 bg-graphite-900 shadow-2xl">
              <div className="flex items-center justify-between border-b border-graphite-800 bg-graphite-950/90 px-4 py-2.5">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#9CA3AF] uppercase">
                  Oficina Vértice // Padrão Técnico
                </span>
                <span className="font-mono text-[11px] text-accent-400">
                  INSPEÇÃO &amp; CUIDADO
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-graphite-950">
                <img
                  src="/images/hero-workshop.jpg"
                  alt="Veículo posicionado em elevador hidráulico dentro de uma oficina mecânica moderna, limpa e bem iluminada"
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950/80 via-graphite-950/15 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute right-4 bottom-3 left-4 flex items-end justify-between gap-4">
                  <p className="text-xs font-medium text-[#E5E7EB] sm:text-sm">
                    Ambiente organizado para diagnósticos objetivos e execução controlada.
                  </p>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        <div className="mt-12 grid gap-4 border-t border-graphite-800 pt-8 sm:grid-cols-3 lg:mt-16">
          {HERO_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="rounded-md border border-graphite-800 bg-graphite-900/75 p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-medium text-accent-400">
                  {pillar.code}
                </span>
                <span className="h-px flex-1 bg-graphite-800" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-base font-semibold text-[#F4F5F7]">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A8B0BC]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

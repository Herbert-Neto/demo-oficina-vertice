import { CheckCircle2, Info } from 'lucide-react';
import { ABOUT_PRINCIPLES } from '../data/siteContent';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section
      id="sobre"
      className="border-b border-graphite-800 bg-graphite-950 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <figure className="relative overflow-hidden rounded-lg border border-graphite-700 bg-graphite-900">
              <div className="aspect-[4/3] w-full overflow-hidden bg-graphite-950">
                <img
                  src="/images/about-diagnostic.jpg"
                  alt="Técnico automotivo com luvas realizando inspeção de precisão em disco de freio ventilado e conjunto de suspensão"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-graphite-800 bg-graphite-900 px-4 py-3">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#A8B0BC] uppercase">
                  Inspeção técnica orientada por método
                </span>
                <span
                  className="h-2 w-2 rounded-full bg-accent-500"
                  aria-hidden="true"
                />
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="02 // Sobre a oficina"
              title="Método, organização e respeito pelo seu tempo e pelo seu carro"
              description="A Oficina Vértice foi concebida em torno de uma filosofia direta: manutenção automotiva de alto nível depende de processos organizados, avaliação honesta e cuidado consistente em cada detalhe."
            />

            <div className="mt-8 space-y-5">
              {ABOUT_PRINCIPLES.map((principle) => (
                <div
                  key={principle.title}
                  className="flex items-start gap-3.5 rounded-md border border-graphite-800 bg-graphite-900/65 p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent-500"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F4F5F7]">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#A8B0BC]">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-md border border-graphite-700/80 bg-graphite-900/90 px-4 py-3.5 text-xs leading-relaxed text-[#B2BAC6]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                aria-hidden="true"
              />
              <p>
                <strong className="font-semibold text-[#F4F5F7]">
                  Nota institucional:
                </strong>{' '}
                a Oficina Vértice é uma empresa fictícia criada para este projeto
                demonstrativo. Os textos representam a estrutura de comunicação de
                uma oficina mecânica moderna, sem reivindicar certificações,
                prêmios ou tempo de atuação reais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { PROCESS_STEPS } from '../data/siteContent';
import { SectionHeader } from './SectionHeader';

export function Process() {
  return (
    <section
      id="processo"
      className="border-b border-graphite-800 bg-graphite-950 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // Processo de atendimento"
          title="Fluxo simples, transparente e sob controle"
          description="Cinco etapas bem definidas para que você acompanhe a avaliação do veículo sem surpresas."
        />

        <ol className="relative mt-12 grid grid-cols-1 gap-5 lg:grid-cols-5 lg:gap-4">
          {PROCESS_STEPS.map((item, index) => (
            <li
              key={item.step}
              className="relative flex flex-col rounded-lg border border-graphite-800 bg-graphite-900/80 p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-500 font-mono text-sm font-semibold text-graphite-950">
                  {item.step}
                </span>
                {index < PROCESS_STEPS.length - 1 && (
                  <span
                    className="hidden h-px flex-1 bg-graphite-700 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="mt-5 font-display text-base font-semibold leading-snug text-[#F4F5F7]">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0BC]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

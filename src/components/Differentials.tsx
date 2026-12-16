import {
  FileText,
  LayoutList,
  MessageSquare,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import { DIFFERENTIALS, type DifferentialIconName } from '../data/siteContent';
import { SectionHeader } from './SectionHeader';

const DIFFERENTIAL_ICONS: Record<DifferentialIconName, typeof ShieldCheck> = {
  'message-square': MessageSquare,
  'search-check': SearchCheck,
  'file-text': FileText,
  'layout-list': LayoutList,
  'shield-check': ShieldCheck,
};

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="border-b border-graphite-800 bg-graphite-900 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // Diferenciais"
          title="Compromissos claros em todas as etapas do atendimento"
          description="Construímos confiança por meio de práticas objetivas que garantem previsibilidade desde a recepção até a retirada do veículo."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {DIFFERENTIALS.map((item, index) => {
            const Icon = DIFFERENTIAL_ICONS[item.iconName];
            const spanClass =
              index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <article
                key={item.id}
                className={`relative flex flex-col justify-between rounded-lg border border-graphite-800 bg-graphite-950 p-6 transition-colors hover:border-graphite-600 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-graphite-700 bg-graphite-900 text-accent-500">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#9CA3AF]">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[#F4F5F7]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0BC]">
                    {item.description}
                  </p>
                </div>

                <div
                  className="mt-6 h-px w-10 bg-accent-500/70"
                  aria-hidden="true"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

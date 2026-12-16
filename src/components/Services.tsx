import {
  ArrowRight,
  ClipboardCheck,
  Cpu,
  Disc,
  Droplets,
  SlidersHorizontal,
  Wind,
} from 'lucide-react';
import { SERVICES, type ServiceIconName } from '../data/siteContent';
import { SectionHeader } from './SectionHeader';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceIconName, typeof ClipboardCheck> = {
  'clipboard-check': ClipboardCheck,
  disc: Disc,
  sliders: SlidersHorizontal,
  cpu: Cpu,
  droplets: Droplets,
  wind: Wind,
};

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="servicos"
      className="border-b border-graphite-800 bg-graphite-900 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="01 // Serviços"
            title="Soluções técnicas para cada sistema do veículo"
            description="Atuação estruturada em manutenção preventiva e corretiva, com foco em confiabilidade mecânica e diagnóstico sem achismos."
          />
          <a
            href="#contato"
            className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-accent-400 transition-colors hover:text-accent-500 md:self-end"
          >
            Precisa de uma avaliação geral?
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-lg border border-graphite-800 bg-graphite-950 p-6 transition-colors hover:border-graphite-600"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-graphite-700 bg-graphite-900 text-accent-500 transition-colors group-hover:border-accent-500/50">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#9CA3AF]">
                      SRV-{service.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-[#F4F5F7]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0BC]">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-graphite-800/90 pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD2DC]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#F4F5F7] transition-colors hover:text-accent-400"
                  >
                    Solicitar avaliação
                    <ArrowRight
                      className="h-4 w-4 text-accent-500 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { SectionHeader } from './SectionHeader';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-graphite-800 bg-graphite-900 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // Perguntas frequentes"
          title="Dúvidas comuns sobre orçamento, revisão e diagnóstico"
          description="Respostas objetivas sobre como funciona o atendimento da Oficina Vértice e sobre o caráter demonstrativo deste site."
          align="center"
        />

        <div className="mt-12 divide-y divide-graphite-800 overflow-hidden rounded-lg border border-graphite-800 bg-graphite-950">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-graphite-900/70 sm:px-6"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-accent-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-base font-semibold text-[#F4F5F7] sm:text-lg">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-accent-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-graphite-800/70 bg-graphite-900/45 px-5 py-4 sm:px-6 sm:pl-13"
                >
                  <p className="text-sm leading-relaxed text-[#B2BAC6] sm:text-base">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

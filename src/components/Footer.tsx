import { ExternalLink } from 'lucide-react';
import { FOOTER_NAV_ITEMS } from '../data/siteContent';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-graphite-950 pt-14 pb-10 text-sm text-[#A8B0BC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-graphite-800 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#inicio" aria-label="Oficina Vértice — Voltar ao topo">
              <BrandMark />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A8B0BC]">
              Oficina mecânica fictícia concebida para demonstrar uma presença
              digital institucional clara, responsiva e orientada à confiança
              técnica.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.16em] text-[#F4F5F7] uppercase">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#A8B0BC] transition-colors hover:text-accent-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-medium tracking-[0.16em] text-[#F4F5F7] uppercase">
              Informações institucionais
            </h2>
            <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A8B0BC]">
              <p>
                <strong className="font-medium text-[#E5E7EB]">Status:</strong>{' '}
                Empresa fictícia para fins demonstrativos.
              </p>
              <p>
                <strong className="font-medium text-[#E5E7EB]">
                  Atendimento:
                </strong>{' '}
                Sem endereço físico, telefone, e-mail ou WhatsApp comercial
                ativo.
              </p>
              <p>
                <strong className="font-medium text-[#E5E7EB]">
                  Formulário:
                </strong>{' '}
                Validação e envio simulados localmente no navegador.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono tracking-[0.06em] text-[#CBD2DC]">
            Projeto demonstrativo — empresa fictícia
          </p>

          <p className="flex flex-wrap items-center gap-1.5">
            <span>Demonstração desenvolvida por</span>
            <a
              href="https://herbertneto.pages.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-accent-400 underline decoration-accent-500/40 underline-offset-4 transition-colors hover:text-accent-500"
            >
              Herbert Neto
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

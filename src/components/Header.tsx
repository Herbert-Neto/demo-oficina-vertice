import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';
import { BrandMark } from './BrandMark';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleCloseMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-graphite-800 bg-graphite-950/92 backdrop-blur-md">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-accent-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-graphite-950"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label="Oficina Vértice — Voltar ao início"
          className="rounded-md py-1 transition-opacity hover:opacity-90"
        >
          <BrandMark />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#F4F5F7]'
                    : 'text-[#A8B0BC] hover:bg-graphite-900 hover:text-[#F4F5F7]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute right-3.5 bottom-0.5 left-3.5 h-0.5 bg-accent-500"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex lg:items-center">
          <a
            href="#contato"
            className="inline-flex items-center gap-1.5 rounded-md bg-accent-500 px-4 py-2.5 text-sm font-semibold text-graphite-950 transition-colors hover:bg-accent-400"
          >
            Solicitar orçamento
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="menu-mobile"
          aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-graphite-700 bg-graphite-900 text-[#F4F5F7] transition-colors hover:border-graphite-600 hover:bg-graphite-800 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="menu-mobile"
          className="border-t border-graphite-800 bg-graphite-950 lg:hidden"
        >
          <nav
            aria-label="Navegação mobile"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleCloseMenu}
                  className={`rounded-md px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'border-l-2 border-accent-500 bg-graphite-900 text-[#F4F5F7]'
                      : 'text-[#A8B0BC] hover:bg-graphite-900 hover:text-[#F4F5F7]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 border-t border-graphite-800 pt-4">
              <a
                href="#contato"
                onClick={handleCloseMenu}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-accent-500 px-4 py-3 text-sm font-semibold text-graphite-950 transition-colors hover:bg-accent-400"
              >
                Solicitar orçamento
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

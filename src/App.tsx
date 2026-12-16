import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Differentials } from './components/Differentials';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { Services } from './components/Services';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);

    const contactSection = document.getElementById('contato');
    if (contactSection) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      contactSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-graphite-950 text-[#F4F5F7]">
      <Header />

      <main id="conteudo-principal" className="flex-1">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <About />
        <Differentials />
        <Process />
        <Faq />
        <Contact preselectedService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}

export default App;

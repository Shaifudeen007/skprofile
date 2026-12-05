import { useState, useEffect, useCallback } from 'react';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CompanyIntro } from './components/CompanyIntro';
import { BrandShowcase } from './components/BrandShowcase';
import { BrandEcosystem } from './components/BrandEcosystem';
import { Capabilities } from './components/Capabilities';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Statistics } from './components/Statistics';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { InvestorsPage } from './pages/InvestorsPage';

function normalizePath(pathname: string) {
  if (pathname === '/investors' || pathname === '/investors/') {
    return '/investors';
  }
  return '/';
}

function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO metadata & page title per route
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (currentPath === '/investors') {
      document.title = 'Investor Relations | Beautyverse Private Limited (SK Beauty-Verse)';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Explore investment opportunities with Beautyverse Private Limited (SK Beauty-Verse) — an integrated Korean aesthetics ecosystem from Chennai to the world.'
        );
      }
    } else {
      document.title = 'Beauty verse Pvt Ltd';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Beauty verse Pvt Ltd - Your premier destination for beauty, skincare, and cosmetics. Discover top-quality products tailored for your needs.'
        );
      }
    }
  }, [currentPath]);

  const handleNavigate = useCallback(
    (path: string, hash?: string) => {
      const targetPath = normalizePath(path);
      if (targetPath !== currentPath) {
        window.history.pushState({}, '', targetPath + (hash || ''));
        setCurrentPath(targetPath);
        if (hash) {
          setTimeout(() => {
            const el = document.querySelector(hash);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (hash) {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath]
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary-foreground">
      {currentPath === '/' && <Loader />}
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <main>
        {currentPath === '/investors' ? (
          <InvestorsPage />
        ) : (
          <>
            <Hero />
            <CompanyIntro />
            <Statistics />
            <BrandShowcase />
            <BrandEcosystem />
            <Capabilities />
            <WhyChooseUs />
            <CTA />
            <Contact />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppButton />
    </div>
  );
}

export default App;

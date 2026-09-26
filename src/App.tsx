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

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary-foreground">
      <Loader />
      <Navbar />
      
      <main>
        <Hero />
        <CompanyIntro />
        <Statistics />
        <BrandShowcase />
        <BrandEcosystem />
        <Capabilities />
        <WhyChooseUs />
        <CTA />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;

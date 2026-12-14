import { useLang } from './i18n/context';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProofStrip from './components/ProofStrip';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Packages from './components/Packages';
import Process from './components/Process';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { t } = useLang();

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>
      <header>
        <Navbar />
      </header>
      <main id="main-content">
        <Hero />
        <ProofStrip />
        <Services />
        <CaseStudies />
        <Packages />
        <Process />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

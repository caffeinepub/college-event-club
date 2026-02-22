import Hero from './components/Hero';
import About from './components/About';
import PrizeSection from './components/PrizeSection';
import Registration from './components/Registration';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <About />
      <PrizeSection />
      <Registration />
      <Gallery />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;

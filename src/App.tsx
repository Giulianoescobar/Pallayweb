import { Navbar } from '@/components/Navbar';
import { WhatsAppFloating } from '@/components/WhatsApp';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
// import { Portfolio } from '@/components/sections/Portfolio';
import { Technologies } from '@/components/sections/Technologies';
import { Plans } from '@/components/sections/Plans';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        {/*<Portfolio />*/}
        <Technologies />
        <Plans />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}

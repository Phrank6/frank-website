import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="relative">
      {/* Fixed navigation */}
      <Navbar />

      {/* Page sections — narrative scroll */}
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}

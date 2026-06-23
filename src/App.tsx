import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import WhyChooseUs from './components/WhyChooseUs';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for animations
    const timer = setTimeout(() => {
      setLoading(false);
      window.scrollTo(0, 0); // Ensure scroll is at top when loaded
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="relative w-full h-full bg-bg-main selection:bg-accent/20 selection:text-text-main text-text-main overflow-x-hidden">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Process />
            <Testimonials />
            <WhyChooseUs />
            <Blog />
            <Contact />
          </main>
          <Footer />
          <FloatingButtons />
        </div>
      )}
    </>
  );
}


import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [dotPosition, setDotPosition] = useState({ x: -100, y: -100 });

  // Custom cursor movement listener (desktop only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setDotPosition({ x: e.clientX, y: e.clientY });
      
      // Delay outer circle movement slightly for a smooth organic follow effect
      const timeout = setTimeout(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      }, 60);

      return () => clearTimeout(timeout);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Dynamic Preloading screen */}
      <Loader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <div className="relative min-h-screen w-full select-none text-slate-800">
          
          {/* Awwwards Custom cursor (Hidden on mobile and tablets) */}
          <div 
            className="custom-cursor max-lg:hidden" 
            style={{ left: `${mousePosition.x}px`, top: `${mousePosition.y}px` }} 
          />
          <div 
            className="custom-cursor-dot max-lg:hidden" 
            style={{ left: `${dotPosition.x}px`, top: `${dotPosition.y}px` }} 
          />

          {/* Core Layout */}
          <Navbar />
          
          <main className="w-full">
            <Hero />
            <About />
            <Stats />
            <Skills />
            <Projects />
            <Experience />
            <Testimonials />
            <Contact />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

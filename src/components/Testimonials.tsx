import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    quote: "Adhithiyan showed an exceptional grasp of Python scripting and ML fundamentals during his internship. His automation scripts significantly optimized our data verification pipelines.",
    name: "Dr. R. K. Nair",
    role: "Technical Advisor",
    company: "Keltron Knowledge Centre"
  },
  {
    quote: "Adhithiyan's enthusiasm for deep learning is remarkable. He quickly grasped data preprocessing steps in our computer vision projects and contributed valuable model evaluations.",
    name: "Sarah George",
    role: "ML Project Lead",
    company: "Acutro Technologies"
  },
  {
    quote: "An extremely capable student with a deep interest in AI architectures and RAG applications. His paper publications on vehicle safety and CNNs demonstrate a strong engineering and research mindset.",
    name: "Prof. Anand Sen",
    role: "Academic Advisor & Research Mentor",
    company: "Department of AI & DS"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play interval
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      {/* Background circular glow */}
      <div className="absolute w-96 h-96 rounded-full bg-accent-purple/5 blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase mb-2">Recommendations</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">Testimonials</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full mt-4" />
        </div>

        {/* Carousel Card Container */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl text-center flex flex-col items-center relative"
            >
              {/* Huge quote icon */}
              <Quote className="text-accent-cyan/15 absolute top-6 left-8" size={64} />
              
              <p className="text-base sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed italic mb-8 max-w-2xl relative z-10">
                "{TESTIMONIALS_DATA[currentIndex].quote}"
              </p>
              
              <div className="space-y-1">
                <h4 className="font-bold text-white tracking-wide font-heading">{TESTIMONIALS_DATA[currentIndex].name}</h4>
                <p className="text-xs text-slate-500 font-mono">
                  {TESTIMONIALS_DATA[currentIndex].role} — <span className="text-accent-cyan">{TESTIMONIALS_DATA[currentIndex].company}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 p-3 rounded-full bg-dark-surface/60 border border-dark-border/40 text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/30 transition-all cursor-pointer hidden sm:flex"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          
          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 p-3 rounded-full bg-dark-surface/60 border border-dark-border/40 text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/30 transition-all cursor-pointer hidden sm:flex"
            aria-label="Next Testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Carousel Indicators / Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {TESTIMONIALS_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                currentIndex === idx 
                  ? 'bg-accent-cyan px-2.5 shadow-[0_0_8px_rgba(0,212,255,0.4)]' 
                  : 'bg-slate-800 hover:bg-slate-700'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Brain, Layers } from 'lucide-react';
import heroImage from '../assets/hero_workspace.png';

const TYPED_ROLES = [
  'AI Engineer',
  'Full Stack Developer',
  'Machine Learning Enthusiast',
  'Data Scientist',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Auto-typing effect
  useEffect(() => {
    let timer: any;
    const currentFullRole = TYPED_ROLES[roleIndex];

    if (isDeleting) {
      // Deleting character
      timer = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
        setTypingSpeed(40); // Delete faster
      }, typingSpeed);
    } else {
      // Typing character
      timer = setTimeout(() => {
        setDisplayedText((prev) => currentFullRole.slice(0, prev.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    // Handle role switches
    if (!isDeleting && displayedText === currentFullRole) {
      // Wait at the end of typing before deleting
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % TYPED_ROLES.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, typingSpeed]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Mesh */}
      <div className="bg-mesh" />

      {/* Background Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 py-12">
        {/* Left Side Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col space-y-6 text-left"
        >
          {/* Welcome Tag */}
          <div className="inline-flex items-center space-x-2 w-max px-3 py-1 rounded-full border border-accent-cyan/25 bg-accent-cyan/5 text-accent-cyan text-xs font-semibold tracking-wider uppercase font-mono">
            <Brain size={12} className="animate-pulse" />
            <span>AI-Driven Architecture</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading leading-tight tracking-tight text-white dark:text-white">
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-blue-400 to-accent-purple glow-cyan">
                Adhithiyan PV
              </span>
            </h1>
            
            {/* Animated Role Subheading */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-heading text-slate-200 min-h-[40px] flex items-center">
              I build solutions in{' '}
              <span className="text-accent-cyan ml-2 border-r-2 border-accent-cyan/80 pr-1 animate-[blink_0.8s_infinite] font-mono font-medium">
                {displayedText}
              </span>
            </h2>
          </div>

          <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 max-w-xl font-light leading-relaxed">
            Building intelligent applications, AI solutions, and modern web experiences. Specializing in Deep Learning, Computer Vision, and Full-Stack developments.
          </p>

          {/* Quick Technical Highlights */}
          <div className="grid grid-cols-3 gap-4 py-4 max-w-md border-y border-slate-900/60 dark:border-slate-800/40">
            <div className="flex items-center space-x-2">
              <Terminal size={16} className="text-accent-cyan" />
              <span className="text-xs font-mono text-slate-400">Python/React</span>
            </div>
            <div className="flex items-center space-x-2">
              <Brain size={16} className="text-accent-purple" />
              <span className="text-xs font-mono text-slate-400">Deep Learning</span>
            </div>
            <div className="flex items-center space-x-2">
              <Layers size={16} className="text-blue-500" />
              <span className="text-xs font-mono text-slate-400">RAG Chatbots</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-bold tracking-wider hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,212,255,0.15)] hover:shadow-[0_0_25px_rgba(0,212,255,0.3)] hover:-translate-y-0.5 cursor-pointer font-heading uppercase text-xs"
            >
              <span>View Projects</span>
              <ArrowRight size={14} />
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3.5 rounded-xl border border-slate-800 hover:border-accent-cyan/30 bg-slate-950/40 hover:bg-slate-900/50 text-slate-300 hover:text-white transition-all hover:-translate-y-0.5 cursor-pointer font-heading uppercase text-xs"
            >
              Contact Me
            </button>
          </div>
        </motion.div>

        {/* Right Side Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative flex items-center justify-center"
        >
          {/* Neon circular glows in the background of image */}
          <div className="absolute w-72 h-72 rounded-full bg-accent-cyan/10 blur-[80px] -top-10 -left-10 animate-pulse-slow" />
          <div className="absolute w-72 h-72 rounded-full bg-accent-purple/10 blur-[80px] -bottom-10 -right-10 animate-pulse-slow" />

          {/* Glass frame for image */}
          <div className="relative p-3 rounded-3xl border border-white/5 bg-slate-900/10 backdrop-blur-md overflow-hidden max-w-full shadow-2xl animate-float">
            <img 
              src={heroImage} 
              alt="Developer Workspace" 
              className="rounded-2xl max-w-full h-auto object-cover border border-white/5 shadow-inner"
            />
            {/* Overlay Grid Line */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div 
        onClick={() => scrollToSection('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity max-sm:hidden"
      >
        <span className="text-[10px] tracking-widest text-slate-500 uppercase font-mono mb-2">Scroll Down</span>
        <div className="w-5 h-8 rounded-full border border-slate-700 p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 rounded-full bg-accent-cyan"
          />
        </div>
      </div>
    </section>
  );
}

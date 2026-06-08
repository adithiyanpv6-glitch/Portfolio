import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Monitor scroll to trigger header background update
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Determine active section based on position
      const scrollPos = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme Toggle Effect
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  };

  // Scroll to section
  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-4 bg-dark-bg/80 dark:bg-black/75 backdrop-blur-md border-b border-dark-border shadow-lg'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="relative w-10 h-10 flex items-center justify-center rounded-lg border border-accent-purple/35 bg-dark-surface/50 group-hover:border-accent-cyan transition-colors">
              <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple font-heading">
                AP
              </span>
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple opacity-0 group-hover:opacity-25 blur-md transition-opacity" />
            </div>
            <span className="text-xl font-bold font-heading tracking-wider text-white dark:text-white dark:group-hover:text-accent-cyan group-hover:text-accent-cyan transition-colors max-sm:hidden">
              ADHITHIYAN
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`text-sm font-medium tracking-wide transition-all relative py-1 cursor-pointer hover:text-accent-cyan ${
                      activeSection === item.id 
                        ? 'text-accent-cyan' 
                        : 'text-slate-400 dark:text-slate-400'
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Theme & CTA */}
            <div className="flex items-center space-x-4 border-l border-slate-800 dark:border-slate-800 pl-6">
              <button
                onClick={toggleTheme}
                className="p-2 text-slate-400 dark:text-slate-400 hover:text-accent-cyan dark:hover:text-accent-cyan hover:bg-dark-surface/50 rounded-lg transition-colors cursor-pointer"
                aria-label="Toggle Theme"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              
              <button
                onClick={() => handleNavClick('contact')}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg border border-accent-purple text-white hover:text-black hover:bg-accent-purple transition-all duration-300 shadow-[0_0_15px_rgba(108,99,255,0.1)] hover:shadow-[0_0_20px_rgba(108,99,255,0.4)] cursor-pointer font-heading"
              >
                Hire Me
              </button>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-400 dark:text-slate-400 hover:text-accent-cyan rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 dark:text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 w-4/5 max-w-sm z-30 bg-dark-surface border-l border-dark-border/40 p-8 flex flex-col justify-between backdrop-blur-lg pt-24"
          >
            <div className="flex flex-col space-y-6">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-mono">Navigation Menu</span>
              <ul className="flex flex-col space-y-4">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`text-xl font-semibold tracking-wide text-left w-full py-2 border-b border-slate-900 ${
                        activeSection === item.id ? 'text-accent-cyan' : 'text-slate-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col space-y-4">
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full text-center py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-semibold tracking-wider uppercase text-sm font-heading"
              >
                Hire Me
              </button>
              <div className="text-center text-xs text-slate-500 font-mono">
                © {new Date().getFullYear()} Adhithiyan. All rights reserved.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer backdrop overlay */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}
    </>
  );
}

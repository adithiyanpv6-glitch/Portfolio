import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 bg-black/60 border-t border-dark-border/40 text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and Copyright */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-black text-white font-heading tracking-widest">ADHITHIYAN P V</span>
            <span className="text-[10px] font-mono text-accent-cyan px-2 py-0.5 rounded bg-accent-cyan/15">AI & DEV</span>
          </div>
          <p className="text-xs text-slate-600 font-mono mt-1">
            © {new Date().getFullYear()} Adhithiyan PV. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-mono uppercase tracking-wider">
          <button onClick={() => handleLinkClick('home')} className="hover:text-accent-cyan transition-colors cursor-pointer">Home</button>
          <button onClick={() => handleLinkClick('about')} className="hover:text-accent-cyan transition-colors cursor-pointer">About</button>
          <button onClick={() => handleLinkClick('skills')} className="hover:text-accent-cyan transition-colors cursor-pointer">Skills</button>
          <button onClick={() => handleLinkClick('projects')} className="hover:text-accent-cyan transition-colors cursor-pointer">Projects</button>
          <button onClick={() => handleLinkClick('experience')} className="hover:text-accent-cyan transition-colors cursor-pointer">Experience</button>
        </div>

        {/* Socials & Back to Top */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4">
            <a 
              href="https://www.linkedin.com/in/adhithiyan-pv/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-accent-cyan transition-colors cursor-pointer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="https://github.com/adhithiyan-pv"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-accent-purple transition-colors cursor-pointer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a 
              href="mailto:adithiyanpv6@gmail.com"
              className="text-slate-400 hover:text-accent-cyan transition-colors cursor-pointer"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-dark-surface border border-dark-border/60 text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/30 transition-all cursor-pointer shadow-lg"
            aria-label="Scroll to Top"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
}

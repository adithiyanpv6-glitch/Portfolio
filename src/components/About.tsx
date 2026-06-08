import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin, Download, Briefcase } from 'lucide-react';
import avatarImage from '../assets/avatar.png';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-dark-surface/30 border-y border-dark-border/40">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase mb-2">Introduction</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">About Me</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full mt-4" />
        </div>

        {/* Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Avatar Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group">
              {/* Decorative backgrounds */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-3xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity" />
              <div className="absolute -inset-1.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-3xl opacity-30 group-hover:opacity-50 blur-sm transition-opacity" />
              
              {/* Profile Image Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black max-w-[320px] shadow-2xl">
                <img 
                  src={avatarImage} 
                  alt="Adhithiyan PV" 
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Side: Description */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            <h3 className="text-2xl font-bold font-heading text-white">
              AI & Full Stack Developer based in India
            </h3>
            
            <p className="text-slate-400 font-light leading-relaxed">
              I am a student of **B.E. Artificial Intelligence and Data Science** with hands-on experience in building predictive models, data preprocessing, Python scripting, and full-stack applications. 
              Having completed internships focused on data pipelines and automation, I love bridging the gap between intelligent AI algorithms and responsive frontend frameworks.
            </p>

            {/* Quick Profile Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2 border-y border-slate-900 dark:border-slate-800/60">
              <div className="flex items-center space-x-3 text-slate-400">
                <MapPin size={18} className="text-accent-cyan" />
                <span className="text-sm">Thiruvananthapuram, India</span>
              </div>
              
              <div className="flex items-center space-x-3 text-slate-400">
                <Calendar size={18} className="text-accent-purple" />
                <span className="text-sm">B.E. Student (Sept 2023 - Present)</span>
              </div>
              
              <div className="flex items-center space-x-3 text-slate-400">
                <GraduationCap size={18} className="text-blue-400" />
                <span className="text-sm">AI and Data Science Specialty</span>
              </div>
              
              <div className="flex items-center space-x-3 text-slate-400">
                <Briefcase size={18} className="text-teal-400" />
                <span className="text-sm">Available for Internships</span>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold font-heading text-white flex items-center space-x-2">
                <GraduationCap size={20} className="text-accent-cyan" />
                <span>Education</span>
              </h4>
              <div className="glass-panel p-4 rounded-xl border border-white/5 relative pl-6">
                <div className="absolute top-0 bottom-0 left-4 w-0.5 bg-accent-cyan/20" />
                <div className="absolute w-2.5 h-2.5 rounded-full bg-accent-cyan left-3 top-5" />
                <span className="text-xs font-mono text-accent-cyan">2023 - Current</span>
                <h5 className="font-semibold text-white mt-1">Bachelor of Engineering (B.E.)</h5>
                <p className="text-sm text-slate-400">Artificial Intelligence and Data Science</p>
              </div>
            </div>

            {/* Resume Button */}
            <div className="pt-2">
              <a 
                href="/resume.pdf" 
                download="Adhithiyan_PV_Resume.pdf"
                className="inline-flex items-center space-x-3 px-6 py-3.5 rounded-xl border border-accent-purple/50 bg-accent-purple/5 text-accent-purple hover:bg-accent-purple hover:text-black hover:shadow-[0_0_20px_rgba(108,99,255,0.3)] transition-all duration-300 font-semibold cursor-pointer text-xs uppercase font-heading tracking-wider"
              >
                <Download size={14} />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

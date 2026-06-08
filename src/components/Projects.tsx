import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Brain, ShieldAlert, HeartPulse, Code, Bot, Sprout } from 'lucide-react';
import { Github } from './BrandIcons';

interface Project {
  title: string;
  category: 'ai' | 'web';
  description: string;
  tech: string[];
  githubUrl: string;
  demoUrl: string;
  icon: any;
  color: string; // Tailwind color classes for glow
}

const PROJECTS_DATA: Project[] = [
  {
    title: 'AI-Based Accident Detection & Smart Emergency Response',
    category: 'ai',
    description: 'Real-time accident detection utilizing deep learning algorithms and instant emergency messaging with GPS coordinates.',
    tech: ['Deep Learning', 'Python', 'OpenCV', 'Twilio API', 'NumPy'],
    githubUrl: 'https://github.com/adhithiyan-pv',
    demoUrl: '#',
    icon: ShieldAlert,
    color: 'from-red-500/20 to-orange-500/20 group-hover:border-red-500/40',
  },
  {
    title: 'Plant Identification Using Deep Learning',
    category: 'ai',
    description: 'Classifier system based on Convolutional Neural Networks (CNN) to identify various plant species and retrieve botanical metadata.',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Pandas'],
    githubUrl: 'https://github.com/adhithiyan-pv',
    demoUrl: '#',
    icon: Sprout,
    color: 'from-emerald-500/20 to-teal-500/20 group-hover:border-emerald-500/40',
  },
  {
    title: 'Support RAG Chatbot',
    category: 'ai',
    description: 'Retrieval-Augmented Generation (RAG) agent capable of parsing workspace files, indexing them into vector storage, and providing context-aware answers.',
    tech: ['Python', 'OpenAI', 'LangChain', 'FAISS', 'Streamlit'],
    githubUrl: 'https://github.com/adhithiyan-pv',
    demoUrl: '#',
    icon: Bot,
    color: 'from-accent-cyan/20 to-blue-500/20 group-hover:border-accent-cyan/40',
  },
  {
    title: 'AI Cyber Security Threat Detection System',
    category: 'ai',
    description: 'Automated analysis tool that scans system logs, identifies anomaly patterns, and alerts users to potential cyber threats.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/adhithiyan-pv',
    demoUrl: '#',
    icon: Brain,
    color: 'from-accent-purple/20 to-fuchsia-500/20 group-hover:border-accent-purple/40',
  },
  {
    title: 'Smart Healthcare Recommendation System',
    category: 'ai',
    description: 'Machine learning classifier designed to analyze symptom inputs and recommend health actions and doctor specializations.',
    tech: ['Python', 'Machine Learning', 'Decision Trees', 'Flask', 'React'],
    githubUrl: 'https://github.com/adhithiyan-pv',
    demoUrl: '#',
    icon: HeartPulse,
    color: 'from-pink-500/20 to-rose-500/20 group-hover:border-pink-500/40',
  },
  {
    title: 'Developer Portfolio Website',
    category: 'web',
    description: 'Highly interactive, dark-themed developer portfolio featuring glassmorphic designs, scroll animations, and complete responsiveness.',
    tech: ['React', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion'],
    githubUrl: 'https://github.com/adhithiyan-pv',
    demoUrl: '#',
    icon: Code,
    color: 'from-blue-500/20 to-accent-purple/20 group-hover:border-blue-500/40',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'ai' | 'web'>('all');

  const filteredProjects = PROJECTS_DATA.filter(
    (p) => filter === 'all' || p.category === filter
  );

  return (
    <section id="projects" className="relative py-24 bg-dark-surface/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase mb-2">Showcase</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">Featured Projects</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full mt-4" />
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center gap-3 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer font-heading ${
              filter === 'all'
                ? 'bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-bold shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                : 'border border-dark-border bg-dark-surface/40 text-slate-400 hover:text-white'
            }`}
          >
            All Work
          </button>
          <button
            onClick={() => setFilter('ai')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer font-heading ${
              filter === 'ai'
                ? 'bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-bold shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                : 'border border-dark-border bg-dark-surface/40 text-slate-400 hover:text-white'
            }`}
          >
            AI & Machine Learning
          </button>
          <button
            onClick={() => setFilter('web')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer font-heading ${
              filter === 'web'
                ? 'bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-bold shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                : 'border border-dark-border bg-dark-surface/40 text-slate-400 hover:text-white'
            }`}
          >
            Web Apps
          </button>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const ProjectIcon = project.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={project.title}
                  className={`glass-panel group rounded-2xl border border-white/5 flex flex-col justify-between overflow-hidden shadow-xl h-full transition-all duration-300 hover:-translate-y-1.5`}
                >
                  {/* Card Banner with Gradient & Dynamic Icon */}
                  <div className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center relative transition-all duration-300 border-b border-white/5`}>
                    
                    {/* Grid Overlay inside Banner */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
                    
                    {/* floating Icon */}
                    <div className="p-5 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md text-white group-hover:scale-110 transition-transform duration-300 z-10">
                      <ProjectIcon size={32} className="text-white group-hover:text-accent-cyan transition-colors" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between text-left">
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono tracking-widest text-accent-cyan uppercase">
                        {project.category === 'ai' ? 'Artificial Intelligence' : 'Web Engineering'}
                      </span>
                      <h3 className="text-lg font-bold font-heading text-white tracking-wide leading-snug group-hover:text-accent-cyan transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-400 font-light leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Badges */}
                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span 
                            key={t} 
                            className="px-2 py-1 rounded bg-dark-surface border border-dark-border/40 text-[10px] font-mono text-slate-400 group-hover:border-slate-800 transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center space-x-4 mt-6 pt-4 border-t border-slate-900/60 dark:border-slate-850/30">
                        <a 
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-accent-cyan transition-colors cursor-pointer"
                        >
                          <Github size={14} />
                          <span>Codebase</span>
                        </a>
                        
                        {project.demoUrl !== '#' && (
                          <a 
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-accent-purple transition-colors cursor-pointer"
                          >
                            <ExternalLink size={14} />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

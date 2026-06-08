import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, Coffee, Globe, Palette, Brain, Eye, 
  MessageSquare, Cpu, GitBranch, Database, Terminal, Check
} from 'lucide-react';
import { Github } from './BrandIcons';

interface Skill {
  name: string;
  icon: any;
  level: string; // e.g. "Advanced", "Intermediate"
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const SKILL_CATEGORIES: Record<string, SkillCategory> = {
  programming: {
    title: 'Programming',
    skills: [
      { name: 'Python', icon: Code, level: 'Advanced' },
      { name: 'Java', icon: Coffee, level: 'Intermediate' },
      { name: 'JavaScript', icon: Terminal, level: 'Advanced' },
      { name: 'C++', icon: Code, level: 'Intermediate' },
    ],
  },
  webdev: {
    title: 'Web Development',
    skills: [
      { name: 'HTML5', icon: Globe, level: 'Advanced' },
      { name: 'CSS3', icon: Palette, level: 'Advanced' },
      { name: 'React', icon: Cpu, level: 'Advanced' },
      { name: 'Node.js', icon: Database, level: 'Intermediate' },
    ],
  },
  ai_ds: {
    title: 'AI & Data Science',
    skills: [
      { name: 'Machine Learning', icon: Brain, level: 'Advanced' },
      { name: 'Deep Learning', icon: Cpu, level: 'Advanced' },
      { name: 'Computer Vision', icon: Eye, level: 'Advanced' },
      { name: 'NLP', icon: MessageSquare, level: 'Intermediate' },
      { name: 'TensorFlow', icon: Cpu, level: 'Advanced' },
      { name: 'PyTorch', icon: Cpu, level: 'Intermediate' },
    ],
  },
  tools: {
    title: 'Tools & Databases',
    skills: [
      { name: 'Git', icon: GitBranch, level: 'Advanced' },
      { name: 'GitHub', icon: Github, level: 'Advanced' },
      { name: 'VS Code', icon: Code, level: 'Advanced' },
      { name: 'MySQL', icon: Database, level: 'Advanced' },
    ],
  },
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="skills" className="relative py-24">
      {/* Mesh Background */}
      <div className="absolute inset-0 bg-radial-[circle_at_right,rgba(0,212,255,0.03)_0%,transparent_60%] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase mb-2">Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">Technical Stack</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full mt-4" />
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer font-heading ${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-bold shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                : 'border border-dark-border bg-dark-surface/40 text-slate-400 hover:text-white hover:border-slate-800'
            }`}
          >
            All Skills
          </button>
          
          {Object.entries(SKILL_CATEGORIES).map(([key, cat]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer font-heading ${
                activeTab === key
                  ? 'bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-bold shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                  : 'border border-dark-border bg-dark-surface/40 text-slate-400 hover:text-white hover:border-slate-800'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {Object.entries(SKILL_CATEGORIES)
            .filter(([key]) => activeTab === 'all' || activeTab === key)
            .map(([_, category]) =>
              category.skills.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <motion.div
                    key={`${skill.name}-${index}`}
                    variants={itemVariants}
                    className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col items-start space-y-4 text-left border border-white/5 shadow-lg group relative overflow-hidden"
                  >
                    {/* Glowing effect inside card */}
                    <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-accent-cyan/5 blur-xl group-hover:bg-accent-cyan/15 transition-all duration-300" />
                    
                    {/* Icon container */}
                    <div className="p-3.5 rounded-xl bg-dark-surface border border-dark-border/60 group-hover:border-accent-cyan/40 text-accent-cyan group-hover:text-accent-purple transition-all duration-300">
                      <IconComponent size={20} className="transition-transform group-hover:scale-110" />
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-white tracking-wide">{skill.name}</h4>
                      <p className="text-xs text-slate-500 font-mono mt-1 flex items-center">
                        <Check size={10} className="text-accent-cyan mr-1.5" />
                        <span>{skill.level}</span>
                      </p>
                    </div>
                  </motion.div>
                );
              })
            )}
        </motion.div>

        {/* Skill details summary footer */}
        <div className="mt-16 glass-panel p-6 rounded-2xl max-w-2xl mx-auto border border-white/5 text-center flex flex-col sm:flex-row items-center justify-around gap-6">
          <div>
            <span className="text-3xl font-black text-accent-cyan font-heading">15+</span>
            <p className="text-xs font-mono text-slate-500 uppercase mt-1">Tools Explored</p>
          </div>
          <div className="w-px h-8 bg-slate-800 hidden sm:block" />
          <div>
            <span className="text-3xl font-black text-accent-purple font-heading">ML/DL</span>
            <p className="text-xs font-mono text-slate-500 uppercase mt-1">Framework Proficiency</p>
          </div>
          <div className="w-px h-8 bg-slate-800 hidden sm:block" />
          <div>
            <span className="text-3xl font-black text-blue-400 font-heading">100%</span>
            <p className="text-xs font-mono text-slate-500 uppercase mt-1">Dedicated Learner</p>
          </div>
        </div>

      </div>
    </section>
  );
}

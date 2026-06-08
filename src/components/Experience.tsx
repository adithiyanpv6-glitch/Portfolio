import { motion } from 'framer-motion';
import { Briefcase, BookOpen, Award, ExternalLink, Calendar, Milestone } from 'lucide-react';

interface TimelineItem {
  title: string;
  subtitle: string;
  date: string;
  description: string[];
  link?: string;
}

const INTERNSHIPS: TimelineItem[] = [
  {
    title: 'Python & ML Intern',
    subtitle: 'Keltron Knowledge Centre – Kerala',
    date: '16 JUN 2025 – 30 JUN 2025',
    description: [
      'Worked on core Python scripting and automated repetitive system tasks.',
      'Developed basic Machine Learning models to understand data pipeline architectures.',
      'Explored real-world AI applications and data preprocessing methodologies.',
    ],
    link: 'https://drive.google.com/file/d/1oUJoAc3lYtn6R74sZr8kVXfeWjokS9Mr/view?usp=drive_link',
  },
  {
    title: 'Machine Learning Intern',
    subtitle: 'Acutro Technologies – Thiruvananthapuram',
    date: '1 APR 2024 – 8 APR 2024',
    description: [
      'Assisted in data preprocessing using Python libraries (NumPy, Pandas).',
      'Explored ML models including Linear Regression, Decision Trees, and K-Nearest Neighbors (KNN).',
      'Gained hands-on experience in ML model training, evaluation, and scripting workflows.',
    ],
    link: 'https://drive.google.com/file/d/1lKMtlzHUYOP2_L1sZe4jiEyQVTU0rpsz/view?usp=drive_link',
  },
];

const PUBLICATIONS: TimelineItem[] = [
  {
    title: 'Research Paper Published',
    subtitle: 'International Conference on Future of Connected Systems - IoT & AI & 5G',
    date: 'Presented & Published',
    description: [
      'Authored research under the topics: "Deep - CNN - Med" (Deep Learning-based medical CNN architectures).',
      'Developed and published a "Proactive Vehicle Safety System" utilizing IoT, AI sensor networks, and proactive safety logic.',
    ],
    link: 'https://drive.google.com/file/d/1SGtwCU84M9Y2n8nxw58bxTDR5cWQePRm/view?usp=drive_link',
  },
];

const CERTIFICATIONS = [
  {
    title: 'Certified in C++ Programming',
    issuer: 'Professional Programming Standards',
    link: 'https://drive.google.com/file/d/12wKKp1mriVIpuOzhAPfU0JtuErwrS WT/view?usp=drive_link',
  },
  {
    title: 'Certified in C Programming',
    issuer: 'Professional Programming Standards',
    link: 'https://drive.google.com/file/d/12wKKp1mriVIpuOzhAPfU0JtuErwrS WT/view?usp=drive_link',
  },
  {
    title: 'Certified in Microsoft Office',
    issuer: 'Microsoft Suite Operations',
    link: 'https://drive.google.com/file/d/1st3IP30nXUJqOFIY5KQikyN9U96Q__yF/view?usp=drive_link',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 bg-dark-surface/30">
      {/* Background Mesh overlay */}
      <div className="absolute inset-0 bg-radial-[circle_at_left,rgba(108,99,255,0.03)_0%,transparent_60%] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase mb-2">Qualifications</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">Experience & Achievements</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full mt-4" />
        </div>

        {/* Dual Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Internships & Papers */}
          <div className="lg:col-span-7 flex flex-col space-y-12">
            
            {/* Internships Section */}
            <div className="space-y-6 text-left">
              <h3 className="text-xl font-bold font-heading text-white flex items-center space-x-3">
                <Briefcase className="text-accent-cyan" size={22} />
                <span>Professional Internships</span>
              </h3>
              
              <div className="space-y-6 relative pl-6 border-l border-slate-800">
                {INTERNSHIPS.map((intern, idx) => (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    key={intern.title}
                    className="glass-panel p-6 rounded-2xl border border-white/5 relative"
                  >
                    {/* Icon Bullet */}
                    <div className="absolute w-3 h-3 rounded-full bg-accent-cyan -left-[30px] top-8 ring-4 ring-black" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                      <div>
                        <h4 className="font-bold text-white tracking-wide">{intern.title}</h4>
                        <span className="text-xs text-slate-500">{intern.subtitle}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-xs text-accent-cyan font-mono bg-accent-cyan/5 border border-accent-cyan/20 px-2.5 py-1 rounded-full w-max">
                        <Calendar size={12} />
                        <span>{intern.date}</span>
                      </div>
                    </div>
                    
                    <ul className="list-disc list-inside text-sm text-slate-400 font-light space-y-2 leading-relaxed">
                      {intern.description.map((desc, i) => (
                        <li key={i}>{desc}</li>
                      ))}
                    </ul>
                    
                    {intern.link && (
                      <a 
                        href={intern.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-accent-cyan/80 hover:text-accent-cyan mt-4 transition-colors cursor-pointer"
                      >
                        <ExternalLink size={12} />
                        <span>View Internship Certificate</span>
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Research Papers Section */}
            <div className="space-y-6 text-left">
              <h3 className="text-xl font-bold font-heading text-white flex items-center space-x-3">
                <BookOpen className="text-accent-purple" size={22} />
                <span>Conference Publications</span>
              </h3>
              
              <div className="space-y-6 relative pl-6 border-l border-slate-800">
                {PUBLICATIONS.map((pub, idx) => (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    key={pub.title}
                    className="glass-panel p-6 rounded-2xl border border-white/5 relative"
                  >
                    {/* Icon Bullet */}
                    <div className="absolute w-3 h-3 rounded-full bg-accent-purple -left-[30px] top-8 ring-4 ring-black" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                      <div>
                        <h4 className="font-bold text-white tracking-wide">{pub.title}</h4>
                        <span className="text-xs text-slate-500">{pub.subtitle}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-xs text-accent-purple font-mono bg-accent-purple/5 border border-accent-purple/20 px-2.5 py-1 rounded-full w-max">
                        <Milestone size={12} />
                        <span>{pub.date}</span>
                      </div>
                    </div>
                    
                    <ul className="list-disc list-inside text-sm text-slate-400 font-light space-y-2 leading-relaxed">
                      {pub.description.map((desc, i) => (
                        <li key={i}>{desc}</li>
                      ))}
                    </ul>
                    
                    {pub.link && (
                      <a 
                        href={pub.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-accent-purple/80 hover:text-accent-purple mt-4 transition-colors cursor-pointer"
                      >
                        <ExternalLink size={12} />
                        <span>View Publication/Certificate</span>
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Certifications */}
          <div className="lg:col-span-5 flex flex-col space-y-6 text-left">
            <h3 className="text-xl font-bold font-heading text-white flex items-center space-x-3">
              <Award className="text-blue-400" size={22} />
              <span>Professional Certifications</span>
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  key={cert.title}
                  className="glass-panel glass-panel-hover p-5 rounded-xl border border-white/5 flex items-center justify-between group"
                >
                  <div className="space-y-1 pr-4">
                    <h4 className="font-bold text-white text-sm sm:text-base tracking-wide group-hover:text-accent-cyan transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-slate-500 font-mono">Issued for Core Engineering Competency</p>
                  </div>
                  
                  <a 
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-lg bg-dark-surface border border-dark-border/40 text-slate-400 group-hover:text-accent-cyan group-hover:border-accent-cyan/30 transition-all cursor-pointer flex-shrink-0"
                    aria-label="View Certificate Link"
                  >
                    <ExternalLink size={16} />
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Achievements Card Banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden mt-6 bg-gradient-to-br from-accent-purple/5 to-accent-cyan/5"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-cyan/10 rounded-full blur-2xl" />
              <h4 className="font-bold text-white mb-2">Key Highlights</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Consistently presenting research topics in international forums and engineering circles. Leveraging academic rigor to deliver optimized code solutions for modern data science challenges.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface StatItemProps {
  end: number;
  suffix: string;
  label: string;
}

function StatCounter({ end, suffix, label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let start = 0;
    const duration = 1500; // ms
    const increment = Math.max(1, Math.floor(end / (duration / 30)));
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [hasAnimated, end]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 glass-panel rounded-2xl border border-white/5 relative overflow-hidden group">
      {/* Glow highlight */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/0 via-transparent to-accent-purple/0 group-hover:from-accent-cyan/5 group-hover:to-accent-purple/5 transition-all duration-300 pointer-events-none" />
      
      <span className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white flex items-center">
        <span>{count}</span>
        <span className="text-accent-cyan font-bold ml-0.5">{suffix}</span>
      </span>
      
      <span className="text-xs font-mono text-slate-500 uppercase tracking-widest mt-2 group-hover:text-slate-400 transition-colors">
        {label}
      </span>
    </div>
  );
}

export default function Stats() {
  const STATS_DATA = [
    { end: 15, suffix: '+', label: 'Projects Completed' },
    { end: 10, suffix: '+', label: 'Technologies Used' },
    { end: 3, suffix: '+', label: 'Research Works' },
    { end: 2, suffix: '+', label: 'Internships Completed' },
  ];

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              key={stat.label}
            >
              <StatCounter end={stat.end} suffix={stat.suffix} label={stat.label} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

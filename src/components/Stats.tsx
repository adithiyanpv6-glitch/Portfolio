import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Wrench, BookOpenCheck, Briefcase } from 'lucide-react';

interface StatItemProps {
  end: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  accent: string;       // main accent colour
  glow: string;         // box-shadow glow colour
  iconBg: string;       // icon circle bg
  border: string;       // border colour
  numColor: string;     // counter number colour
}

function StatCard({
  end, suffix, label, sublabel,
  icon, accent, glow, iconBg, border, numColor,
}: StatItemProps) {
  const [count, setCount]           = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref                          = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting && !hasAnimated) setHasAnimated(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;
    let cur = 0;
    const inc = Math.max(1, Math.floor(end / 40));
    const t = setInterval(() => {
      cur += inc;
      if (cur >= end) { setCount(end); clearInterval(t); }
      else setCount(cur);
    }, 35);
    return () => clearInterval(t);
  }, [hasAnimated, end]);

  return (
    <div
      ref={ref}
      style={{
        position: 'relative',
        borderRadius: 16,
        padding: '28px 24px 24px',
        background: 'rgba(12,12,16,0.92)',
        border: `1px solid ${border}`,
        boxShadow: `0 0 32px ${glow}, inset 0 1px 0 rgba(255,255,255,0.06)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        overflow: 'hidden',
        transition: 'transform 0.25s, box-shadow 0.25s',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.transform   = 'translateY(-4px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow  = `0 0 48px ${glow}, inset 0 1px 0 rgba(255,255,255,0.08)`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.transform   = 'translateY(0)';
        (e.currentTarget as HTMLDivElement).style.boxShadow  = `0 0 32px ${glow}, inset 0 1px 0 rgba(255,255,255,0.06)`;
      }}
    >
      {/* Corner accent bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 3,
        background: accent,
        borderRadius: '16px 16px 0 0',
      }} />

      {/* Icon */}
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: iconBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        {icon}
      </div>

      {/* Number */}
      <div>
        <div style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(36px, 4vw, 52px)',
          fontWeight: 900,
          color: numColor,
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}>
          {count}<span style={{ fontSize: '0.6em' }}>{suffix}</span>
        </div>

        {/* Label */}
        <div style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: '#ffffff',
          marginTop: 8,
          letterSpacing: '0.03em',
        }}>
          {label}
        </div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 11,
          color: 'rgba(255,255,255,0.35)',
          marginTop: 3,
          letterSpacing: '0.04em',
        }}>
          {sublabel}
        </div>
      </div>
    </div>
  );
}

const STATS = [
  {
    end: 3, suffix: '+',
    label: 'Projects Completed',
    sublabel: 'Built & deployed end-to-end',
    icon: <FolderGit2 size={22} color="#60a5fa" />,
    accent:   'linear-gradient(90deg,#1d4ed8,#3b82f6)',
    glow:     'rgba(59,130,246,0.18)',
    iconBg:   'rgba(59,130,246,0.12)',
    border:   'rgba(59,130,246,0.28)',
    numColor: '#93c5fd',
  },
  {
    end: 10, suffix: '+',
    label: 'Tools & Technologies',
    sublabel: 'Across AI, ML & CyberSec',
    icon: <Wrench size={22} color="#a78bfa" />,
    accent:   'linear-gradient(90deg,#6d28d9,#8b5cf6)',
    glow:     'rgba(139,92,246,0.18)',
    iconBg:   'rgba(139,92,246,0.12)',
    border:   'rgba(139,92,246,0.28)',
    numColor: '#c4b5fd',
  },
  {
    end: 2, suffix: '',
    label: 'Research Works',
    sublabel: 'Completed & documented',
    icon: <BookOpenCheck size={22} color="#34d399" />,
    accent:   'linear-gradient(90deg,#065f46,#10b981)',
    glow:     'rgba(16,185,129,0.18)',
    iconBg:   'rgba(16,185,129,0.12)',
    border:   'rgba(16,185,129,0.28)',
    numColor: '#6ee7b7',
  },
  {
    end: 2, suffix: '+',
    label: 'Internships Completed',
    sublabel: 'Industry experience gained',
    icon: <Briefcase size={22} color="#fbbf24" />,
    accent:   'linear-gradient(90deg,#92400e,#f59e0b)',
    glow:     'rgba(245,158,11,0.18)',
    iconBg:   'rgba(245,158,11,0.10)',
    border:   'rgba(245,158,11,0.28)',
    numColor: '#fde68a',
  },
];

export default function Stats() {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

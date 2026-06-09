import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Shield, Cpu, Lock, Activity } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.85, ease: 'easeOut' as const, delay },
});

/** Blinking cursor */
function Cursor() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setOn(v => !v), 530);
    return () => clearInterval(t);
  }, []);
  return (
    <span style={{
      display: 'inline-block', width: 2, height: '1em',
      background: on ? 'rgba(200,180,255,0.8)' : 'transparent',
      verticalAlign: 'text-bottom', marginLeft: 3,
      transition: 'background 0.1s',
    }} />
  );
}

/** Scrolling terminal log lines */
const LOG_LINES = [
  '> Initializing threat detection module...',
  '> Loading ML inference engine v3.2...',
  '> Connecting to secure data pipeline...',
  '> Scanning vulnerabilities — 0 found.',
  '> Neural network ready. Accuracy: 97.4%',
  '> Encrypted session established.',
];

function TerminalLog() {
  const [lines, setLines] = useState<string[]>([LOG_LINES[0]]);
  useEffect(() => {
    let i = 1;
    const t = setInterval(() => {
      if (i < LOG_LINES.length) {
        setLines(prev => [...prev.slice(-4), LOG_LINES[i]]);
        i++;
      }
    }, 950);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{
      fontFamily: 'monospace',
      fontSize: 10,
      color: 'rgba(160,220,160,0.55)',
      lineHeight: 1.7,
      letterSpacing: '0.04em',
    }}>
      {lines.map((l, i) => (
        <div key={i} style={{ opacity: i === lines.length - 1 ? 1 : 0.5 }}>
          {l}{i === lines.length - 1 && <Cursor />}
        </div>
      ))}
    </div>
  );
}

export default function Loader({ onComplete }: LoaderProps) {
  const [visible, setVisible] = useState(true);
  const [offset, setOffset]   = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      setOffset({ x: (e.clientX - cx) / cx * 8, y: (e.clientY - cy) / cy * 6 });
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, []);

  const handleEnter = () => {
    setVisible(false);
    setTimeout(onComplete, 750);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75 }}
          className="fixed inset-0 z-50 overflow-hidden flex flex-col"
          style={{ background: '#0a0a0b' }}
        >
          {/* ── Photo background ── */}
          <motion.div
            animate={{ x: offset.x * 0.5, y: offset.y * 0.5 }}
            transition={{ type: 'spring', stiffness: 55, damping: 20 }}
            className="absolute inset-0 pointer-events-none"
            style={{ zIndex: 1 }}
          >
            <div style={{
              position: 'absolute', top: 0, right: 0,
              width: '62%', height: '100%',
              backgroundImage: "url('/profile.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center 10%',
              opacity: 0.5,
            }} />
          </motion.div>

          {/* Gradient fade left */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'linear-gradient(105deg, #0a0a0b 32%, rgba(10,10,11,0.85) 52%, rgba(10,10,11,0.2) 78%, rgba(10,10,11,0.05) 100%)',
            zIndex: 2,
          }} />
          {/* Top & bottom atmospheric fade */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 25%, transparent 65%, rgba(0,0,0,0.72) 100%)',
            zIndex: 3,
          }} />

          {/* Decorative rings */}
          {[440, 300].map((r, i) => (
            <div key={i} className="absolute pointer-events-none" style={{
              width: r, height: r, borderRadius: '50%',
              border: `1px solid rgba(255,255,255,${i === 0 ? 0.06 : 0.035})`,
              right: '10%', top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 4,
            }} />
          ))}

          {/* Grain */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: "url('/loader-bg.jpg')",
            backgroundSize: 'cover', opacity: 0.045,
            mixBlendMode: 'screen', zIndex: 5,
          }} />

          {/* Scan line animation */}
          <motion.div
            animate={{ y: ['0%', '100%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            className="absolute left-0 right-0 pointer-events-none"
            style={{
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(180,150,255,0.08), transparent)',
              zIndex: 6,
            }}
          />

          {/* ── TOP NAV ── */}
          <motion.header
            {...fadeUp(0.05)}
            className="relative flex items-center justify-between px-8 md:px-14 pt-7"
            style={{ zIndex: 10 }}
          >
            {/* Secure status pill */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 6, height: 6, borderRadius: '50%',
                background: '#4ade80',
                boxShadow: '0 0 6px rgba(74,222,128,0.6)',
                animation: 'pulse 2s infinite',
              }} />
              <span style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 10, fontWeight: 700,
                letterSpacing: '0.22em',
                color: 'rgba(255,255,255,0.35)',
                textTransform: 'uppercase',
              }}>
                Secure Session
              </span>
            </div>

            {/* Right link */}
            <button onClick={handleEnter} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 11, fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'rgba(255,255,255,0.5)',
              background: 'none', border: 'none', cursor: 'pointer',
              textTransform: 'uppercase',
            }}>
              Enter Portfolio <ArrowRight size={12} />
            </button>
          </motion.header>

          {/* ── MAIN LEFT CONTENT ── */}
          <div className="relative flex flex-col justify-center flex-1 px-8 md:px-14 pb-6"
            style={{ zIndex: 10, maxWidth: 640 }}>

            {/* Tech badges row */}
            <motion.div {...fadeUp(0.18)} style={{ display: 'flex', gap: 8, marginBottom: 22, flexWrap: 'wrap' }}>
              {[
                { icon: <Shield size={10} />, label: 'CyberSec' },
                { icon: <Cpu size={10} />,    label: 'Machine Learning' },
                { icon: <Activity size={10} />, label: 'Data Science' },
                { icon: <Lock size={10} />,   label: 'Penetration Testing' },
              ].map(b => (
                <span key={b.label} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  padding: '4px 10px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 4,
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 9, fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: 'rgba(255,255,255,0.45)',
                  textTransform: 'uppercase',
                }}>
                  {b.icon} {b.label}
                </span>
              ))}
            </motion.div>

            {/* Name */}
            <motion.h1 {...fadeUp(0.28)} style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 'clamp(28px, 4.2vw, 56px)',
              fontWeight: 900, letterSpacing: '0.04em',
              color: '#ffffff', margin: '0 0 10px',
              textShadow: '0 0 40px rgba(180,150,255,0.15)',
              lineHeight: 1.05,
              whiteSpace: 'nowrap',
            }}>
              ADHITHIYAN PV
            </motion.h1>

            {/* Designation */}
            <motion.p {...fadeUp(0.38)} style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 'clamp(11px, 1.2vw, 16px)',
              fontWeight: 700,
              color: 'rgba(200,180,255,0.7)',
              margin: '0 0 22px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}>
              Cyber Security Analyst &nbsp;×&nbsp; Machine Learning Engineer
            </motion.p>

            {/* 2-sentence description */}
            <motion.p {...fadeUp(0.48)} style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(12px, 1vw, 14px)',
              color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.75, maxWidth: 400, margin: '0 0 32px',
            }}>
              Leveraging AI, Machine Learning and Data Science to detect threats,
              automate defenses and build cyber-resilient intelligent systems.
              Where deep learning meets digital security — that's where I operate.
            </motion.p>

            {/* CTA */}
            <motion.div {...fadeUp(0.58)}>
              <button
                onClick={handleEnter}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.88)';
                  (e.currentTarget as HTMLButtonElement).style.transform   = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#ffffff';
                  (e.currentTarget as HTMLButtonElement).style.transform   = 'translateY(0)';
                }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '13px 26px',
                  background: '#ffffff', color: '#0a0a0b',
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 12, fontWeight: 800,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  border: 'none', borderRadius: 5, cursor: 'pointer',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
                  transition: 'background 0.2s, transform 0.2s',
                }}
              >
                Start Exploring <ArrowRight size={14} />
              </button>
            </motion.div>

            {/* Terminal log — techy element */}
            <motion.div
              {...fadeUp(0.7)}
              style={{
                marginTop: 28,
                padding: '10px 14px',
                background: 'rgba(0,0,0,0.35)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 6,
                maxWidth: 370,
                backdropFilter: 'blur(4px)',
              }}
            >
              <TerminalLog />
            </motion.div>
          </div>

          {/* ── BOTTOM STATS ── */}
          <motion.footer
            {...fadeUp(0.78)}
            className="relative px-8 md:px-14 pb-9"
            style={{ zIndex: 10 }}
          >
            {/* Thin separator */}
            <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', marginBottom: 20, maxWidth: 580 }} />

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 36, flexWrap: 'wrap' }}>
              {[
                { value: '@ Blackbox Learning', label: 'Currently working — Trivandrum' },
                { value: '3+',   label: 'Internships completed' },
                { value: '10+',  label: 'Tools & technologies' },
                { value: 'BE',   label: 'AI & Data Science — Sept 2023' },
              ].map(s => (
                <div key={s.label}>
                  <p style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: s.value.startsWith('@') ? 13 : 'clamp(18px,1.8vw,24px)',
                    fontWeight: 800, color: '#fff', margin: 0,
                    letterSpacing: s.value.startsWith('@') ? '0.05em' : '-0.01em',
                  }}>
                    {s.value}
                  </p>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 10, color: 'rgba(255,255,255,0.28)',
                    margin: '3px 0 0', letterSpacing: '0.04em',
                  }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

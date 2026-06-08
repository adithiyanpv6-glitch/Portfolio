import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  'Initializing neural network layers...',
  'Configuring data pipelines (NumPy/Pandas)...',
  'Loading TensorFlow & PyTorch models...',
  'Compiling React + Tailwind UI components...',
  'Resolving RAG vector database connections...',
  'System optimization: Complete.',
];

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Progress increment timer
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDone(true);
          setTimeout(onComplete, 800); // Wait briefly before closing loader
          return 100;
        }
        // Increment faster in the beginning, slower near the end
        const diff = Math.random() * (prev < 30 ? 15 : prev < 70 ? 8 : 4);
        return Math.min(Math.floor(prev + diff), 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    // Dynamic text steps based on progress
    const index = Math.min(
      Math.floor((progress / 100) * LOADING_STEPS.length),
      LOADING_STEPS.length - 1
    );
    setStepIndex(index);
  }, [progress]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white p-4"
        >
          {/* Neon mesh background in loader */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(108,99,255,0.05)_0%,transparent_70%] pointer-events-none" />

          <div className="w-full max-w-md flex flex-col space-y-6 z-10">
            {/* Terminal Logo */}
            <div className="flex items-center space-x-3 justify-center mb-4">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-lg border border-accent-purple/30 bg-dark-surface/50">
                <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple select-none font-heading">
                  AP
                </span>
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple opacity-20 blur-md" />
              </div>
              <div className="text-left">
                <h2 className="text-lg font-bold tracking-wider font-heading">ADHITHIYAN P V</h2>
                <p className="text-xs text-slate-500 uppercase tracking-widest">AI & Full Stack Workspace</p>
              </div>
            </div>

            {/* Percentage Indicator */}
            <div className="text-center">
              <span className="text-6xl font-black font-heading tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-blue-400 to-accent-purple">
                {progress}%
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="relative w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/40">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
                className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple rounded-full shadow-[0_0_10px_rgba(0,212,255,0.5)]"
              />
            </div>

            {/* Console Log Message */}
            <div className="h-6 flex items-center justify-center">
              <p className="text-sm font-mono text-slate-400 text-center flex items-center justify-center">
                <span className="text-accent-cyan mr-2">$</span>
                <span className="inline-block">{LOADING_STEPS[stepIndex]}</span>
                <span className="w-1.5 h-4 bg-accent-purple ml-1 animate-pulse" />
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

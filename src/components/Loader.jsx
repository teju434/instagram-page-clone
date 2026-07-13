import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }
        const diff = Math.random() * 15;
        return Math.min(prev + diff, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05060c] overflow-hidden"
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Background Matrix/Web lines */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="rgba(255, 45, 85, 0.15)" strokeWidth="1" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="rgba(255, 45, 85, 0.15)" strokeWidth="1" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(0, 136, 255, 0.1)" strokeWidth="1" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(0, 136, 255, 0.1)" strokeWidth="1" />
        </svg>
      </div>

      {/* Main Web Weaving Animation */}
      <div className="relative w-80 h-80 flex items-center justify-center">
        {/* Animated Web Lines */}
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0">
          {/* Radial strands */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x2 = 50 + 45 * Math.cos(rad);
            const y2 = 50 + 45 * Math.sin(rad);
            return (
              <motion.line
                key={`radial-${angle}`}
                x1="50"
                y1="50"
                x2={x2}
                y2={y2}
                stroke="#0088ff"
                strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: Math.min(1, progress / 70) }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            );
          })}

          {/* Concentric spiral rings */}
          {[10, 20, 30, 40, 45].map((radius, rIdx) => {
            // Draw a polygon to look like a realistic web ring
            const points = Array.from({ length: 12 }, (_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              return `${x},${y}`;
            }).join(' ');

            return (
              <motion.polygon
                key={`ring-${rIdx}`}
                points={points}
                fill="none"
                stroke="#ff2d55"
                strokeWidth="0.8"
                className="drop-shadow-[0_0_4px_#ff2d55]"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress >= rIdx * 15 ? 1 : 0 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
            );
          })}
        </svg>

        {/* Inner Digital Tech Circle */}
        <div className="relative w-40 h-40 flex flex-col items-center justify-center rounded-full border border-red-500/20 bg-[#0d1121]/80 backdrop-blur-md shadow-[0_0_30px_rgba(255,45,85,0.15)] z-10">
          {/* Cyber spider icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [0.9, 1.1, 0.9], opacity: 1 }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="w-12 h-12 flex items-center justify-center mb-1 text-[#ff2d55]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-10 h-10">
              <path d="M12 2v6M12 16v6" />
              {/* Spider Body */}
              <circle cx="12" cy="12" r="3.5" fill="currentColor" opacity="0.2" />
              <circle cx="12" cy="12" r="2.5" />
              <ellipse cx="12" cy="7.5" rx="1.5" ry="1.5" />
              {/* Left legs */}
              <path d="M9.5 12C7.5 12 5.5 11 4.5 9M9.5 13C6.5 14 5 15.5 4 17.5M9.5 11C7 9.5 6 7.5 5.5 5.5" />
              {/* Right legs */}
              <path d="M14.5 12C16.5 12 18.5 11 19.5 9M14.5 13C17.5 14 19 15.5 20 17.5M14.5 11C17 9.5 18 7.5 18.5 5.5" />
            </svg>
          </motion.div>

          <span className="text-2xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-[#ff2d55] to-[#0088ff]">
            {Math.round(progress)}%
          </span>
          <span className="text-[10px] tracking-[0.2em] font-medium text-slate-400 uppercase mt-1">
            Weaving Web
          </span>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="mt-8 w-64 h-[2px] bg-slate-800 rounded-full overflow-hidden relative">
        <motion.div
          className="h-full bg-gradient-to-r from-[#0088ff] via-[#ff2d55] to-[#0088ff]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 text-xs font-mono text-slate-500 tracking-wider">
        SETTIPALLI PRASANTH // PORTFOLIO
      </div>
    </motion.div>
  );
}

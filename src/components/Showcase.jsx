import React from 'react';
import { motion } from 'framer-motion';

export default function Showcase() {
  const categories = [
    {
      id: 'smart-farming',
      title: 'Smart Farming',
      subtitle: 'IoT integration and agricultural diagnostics.',
      description: 'Deploying sensory nets to capture soil chemistry, ambient humidity, and thermal variance, linking local fields directly to decision engines.',
      color: '#ff2d55',
      // SVG: digital sensor node + growing seedling
      illustration: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="35" r="8" fill="none" stroke="#ff2d55" strokeWidth="1.5" className="animate-pulse" />
          <path d="M 50 43 L 50 75" stroke="#ff2d55" strokeWidth="1.5" strokeDasharray="2,2" />
          {/* Circuity connections */}
          <path d="M 50 55 L 35 62 L 35 70" stroke="#0088ff" strokeWidth="1" fill="none" />
          <path d="M 50 62 L 65 68 L 65 75" stroke="#10b981" strokeWidth="1" fill="none" />
          <circle cx="35" cy="70" r="2" fill="#0088ff" />
          <circle cx="65" cy="75" r="2" fill="#10b981" />
          {/* Seedling leaf */}
          <path d="M 50 35 Q 60 25 58 15 Q 48 25 50 35" fill="#10b981" className="origin-bottom animate-[float_4s_infinite]" />
          <path d="M 50 35 Q 40 28 42 20 Q 52 27 50 35" fill="#10b981" className="origin-bottom animate-[float_5s_infinite]" />
        </svg>
      )
    },
    {
      id: 'organic-agri',
      title: 'Organic Agriculture',
      subtitle: 'Eco-friendly crop nutrition solutions.',
      description: 'Harnessing organic microbiology, composting formulas, and natural bio-stimulants to feed crop biology without synthetic chemical dependency.',
      color: '#10b981',
      // SVG: deep soil layers + growing roots + microbes
      illustration: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Soil line */}
          <line x1="15" y1="60" x2="85" y2="60" stroke="#854d0e" strokeWidth="2.5" />
          {/* Branching plant roots */}
          <motion.path
            d="M 50 60 Q 48 70 38 78 T 25 90 M 50 60 Q 53 72 65 82 T 75 92 M 50 60 L 50 85"
            fill="none"
            stroke="#10b981"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />
          {/* Microbe particles floating */}
          <circle cx="30" cy="70" r="1.5" fill="#10b981" className="animate-ping" />
          <circle cx="70" cy="75" r="2.5" fill="#f59e0b" className="animate-pulse" />
          <circle cx="45" cy="80" r="1.8" fill="#10b981" className="animate-[float_6s_infinite]" />
          {/* Tiny plant sprout above ground */}
          <path d="M 50 60 L 50 45" stroke="#10b981" strokeWidth="2" />
          <path d="M 50 45 Q 62 38 60 28 Q 48 35 50 45" fill="#10b981" />
        </svg>
      )
    },
    {
      id: 'precision-irrigation',
      title: 'Precision Irrigation',
      subtitle: 'Optimizing water expenditure.',
      description: 'Designing state-of-the-art micro-irrigation systems. Controls water volume and soil moisture ratios to avoid runoff and secure vital aquifers.',
      color: '#0088ff',
      // SVG: water drip nozzle + moisture arcs
      illustration: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Pipe line */}
          <rect x="15" y="25" width="70" height="10" fill="none" stroke="#0088ff" strokeWidth="2" rx="2" />
          {/* Drip emitter */}
          <rect x="44" y="35" width="12" height="15" fill="#0088ff" />
          {/* Flow water drops */}
          <motion.path
            d="M 50 50 Q 50 75 50 85"
            fill="none"
            stroke="#0088ff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4,8"
            animate={{ strokeDashoffset: -24 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
          {/* Hydration ripple circles */}
          <circle cx="50" cy="85" r="6" fill="none" stroke="#0088ff" strokeWidth="1" className="animate-ping" />
          <circle cx="50" cy="85" r="12" fill="none" stroke="#0088ff" strokeWidth="0.8" opacity="0.4" className="animate-pulse" />
        </svg>
      )
    },
    {
      id: 'greenhouse-tech',
      title: 'Greenhouse Automation',
      subtitle: 'Climate control for vertical systems.',
      description: 'Integrating internal venting networks, temperature automation, heating panels, and UV growth lamps to provide year-round crop growth limits.',
      color: '#f59e0b',
      // SVG: solar heat waves + dome shape + plants
      illustration: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Greenhouse dome silhouette */}
          <path d="M 15 80 A 35 35 0 0 1 85 80 Z" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,3" />
          <line x1="10" y1="80" x2="90" y2="80" stroke="#f59e0b" strokeWidth="2" />
          {/* Glowing Solar rays */}
          <g className="animate-[float_5s_infinite] origin-center">
            <line x1="50" y1="10" x2="50" y2="25" stroke="#f59e0b" strokeWidth="1.5" />
            <line x1="35" y1="15" x2="42" y2="25" stroke="#f59e0b" strokeWidth="1.5" />
            <line x1="65" y1="15" x2="58" y2="25" stroke="#f59e0b" strokeWidth="1.5" />
          </g>
          {/* Grow rack shapes */}
          <rect x="25" y="70" width="15" height="10" fill="none" stroke="#f59e0b" strokeWidth="1" />
          <rect x="60" y="70" width="15" height="10" fill="none" stroke="#f59e0b" strokeWidth="1" />
          {/* Small crops inside */}
          <path d="M 32 70 Q 32 60 35 60 Q 38 60 38 70" fill="#10b981" />
          <path d="M 67 70 Q 67 60 70 60 Q 73 60 73 70" fill="#10b981" />
        </svg>
      )
    },
    {
      id: 'crop-monitoring',
      title: 'Crop Monitoring',
      subtitle: 'Visual diagnosis and soil profiles.',
      description: 'Analyzing field leaf symptoms, nutrient profiles, and soil chemistry data to diagnose pest concentrations and prevent early-stage crop stress.',
      color: '#ff2d55',
      // SVG: radar grids + agricultural landscape
      illustration: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Landscape grid lines */}
          <path d="M 20 80 L 40 50 M 80 80 L 60 50 M 50 80 L 50 50" stroke="rgba(255, 45, 85, 0.3)" strokeWidth="1" />
          <line x1="30" y1="65" x2="70" y2="65" stroke="rgba(255, 45, 85, 0.3)" strokeWidth="1" />
          {/* Scanning radar sweeping lines */}
          <circle cx="50" cy="40" r="25" fill="none" stroke="#ff2d55" strokeWidth="0.8" className="animate-pulse" />
          <line x1="50" y1="40" x2="75" y2="40" stroke="#0088ff" strokeWidth="1" className="origin-center animate-[spin_4s_linear_infinite]" />
          {/* Stalks of crops */}
          <line x1="28" y1="80" x2="28" y2="72" stroke="#10b981" strokeWidth="1.5" />
          <line x1="50" y1="80" x2="50" y2="70" stroke="#10b981" strokeWidth="1.5" />
          <line x1="72" y1="80" x2="72" y2="73" stroke="#10b981" strokeWidth="1.5" />
        </svg>
      )
    }
  ];

  return (
    <section
      id="showcase"
      className="relative min-h-screen py-24 bg-[#05060b] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-web-background opacity-10 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-gradient-to-r from-spidey-red/5 to-spidey-blue/5 blur-[120px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        {/* Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-4xl md:text-5xl uppercase text-white tracking-widest"
          >
            Agriculture <span className="text-transparent bg-clip-text bg-gradient-to-r from-agri-green to-spidey-blue">Showcase</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-agri-green to-spidey-blue mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch justify-center">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between group hover:border-white/10 hover:shadow-2xl transition-all duration-300 shine-effect"
            >
              <div>
                {/* SVG Illustration wrapper */}
                <div className="w-full h-40 bg-slate-950/60 rounded-xl mb-6 border border-white/5 flex items-center justify-center p-4 relative overflow-hidden group-hover:border-spidey-red/20 transition-colors">
                  {cat.illustration}
                  {/* Subtle spider web backing overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_0)] bg-[size:16px_16px] pointer-events-none" />
                </div>

                <h3 
                  className="font-display font-black text-xl uppercase mb-2 group-hover:text-white transition-colors"
                  style={{ color: cat.color }}
                >
                  {cat.title}
                </h3>
                <span className="block text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-4">
                  {cat.subtitle}
                </span>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                <span>Agri Tech Systems</span>
                <span style={{ color: cat.color }}>Stable Yields</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

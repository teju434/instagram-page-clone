import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, Zap, ShieldAlert, Cpu } from 'lucide-react';

export default function Achievements() {
  const [hoveredBadge, setHoveredBadge] = useState(null);

  const badges = [
    {
      id: 'agri-innovator',
      title: "Agri Innovator Award",
      issuer: "SMVE Engineering College",
      desc: "Honored for outstanding research and presentation of IoT automated hydroponic racks.",
      icon: Leaf,
      color: "#10b981",
      accent: "rgba(16, 185, 129, 0.4)"
    },
    {
      id: 'field-master',
      title: "Bio-Product Specialist",
      issuer: "IPL Biologicals Ltd",
      desc: "Authorized field coordinator certifying successful bio-fertilizer and marketing outreach.",
      icon: Zap,
      color: "#ff2d55",
      accent: "rgba(255, 45, 85, 0.4)"
    },
    {
      id: 'top-scholar',
      title: "Academic Excellence Shield",
      issuer: "Narayana English School",
      desc: "Presented for securing an exceptional 9.7 GPA in general science secondary board exams.",
      icon: Award,
      color: "#0088ff",
      accent: "rgba(0, 136, 255, 0.4)"
    },
    {
      id: 'dca-distinction',
      title: "Tech Applications Diploma",
      issuer: "DCA Board Certification",
      desc: "Completed computing coursework focusing on data operations and professional office suites.",
      icon: Cpu,
      color: "#f59e0b",
      accent: "rgba(245, 158, 11, 0.4)"
    }
  ];

  return (
    <section
      id="achievements"
      className="relative min-h-screen py-24 bg-[#05060b] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-web-background opacity-10 pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-spidey-blue/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        {/* Title */}
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-4xl md:text-5xl uppercase text-white tracking-widest"
          >
            Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-spidey-red to-spidey-blue">Badges</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-spidey-red to-spidey-blue mx-auto mt-4 rounded-full" />
          <p className="text-xs uppercase tracking-widest text-slate-500 mt-6">
            Hover over the badges to unlock Spider-Verse dimension glitch effects
          </p>
        </div>

        {/* Badges Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((badge) => {
            const BadgeIcon = badge.icon;
            const isHovered = hoveredBadge === badge.id;

            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: badge.id === 'agri-innovator' ? 0 : 0.1 }}
                onMouseEnter={() => setHoveredBadge(badge.id)}
                onMouseLeave={() => setHoveredBadge(null)}
                className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col items-center text-center relative overflow-hidden group clickable"
                style={{
                  boxShadow: isHovered 
                    ? `0 0 35px ${badge.accent}`
                    : '0 8px 32px 0 rgba(0, 0, 0, 0.5)'
                }}
              >
                {/* Spider-Verse style dimension glitch background lines */}
                {isHovered && (
                  <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
                    <div className="absolute w-full h-[1px] bg-[#ff2d55] top-1/4 left-0 animate-[pulse_0.2s_infinite]" />
                    <div className="absolute w-full h-[1px] bg-[#0088ff] top-2/3 left-0 animate-[pulse_0.15s_infinite]" />
                    <div className="absolute w-[1px] h-full bg-[#10b981] left-1/3 top-0 animate-[pulse_0.3s_infinite]" />
                  </div>
                )}

                {/* Badge Icon Emblem */}
                <div 
                  className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 relative z-10 transition-all duration-300 ${
                    isHovered ? 'animate-text-glitch rotate-[360deg] scale-110' : ''
                  }`}
                  style={{
                    backgroundColor: `${badge.color}15`,
                    border: `2px solid ${badge.color}`,
                    boxShadow: isHovered ? `0 0 25px ${badge.color}` : 'none'
                  }}
                >
                  <BadgeIcon size={32} style={{ color: badge.color }} />
                </div>

                {/* Badge Content */}
                <h3 className="font-display font-black text-lg text-white uppercase mb-1 relative z-10">
                  {badge.title}
                </h3>
                <span 
                  className="text-[10px] font-bold uppercase tracking-wider mb-4 px-2 py-0.5 rounded relative z-10"
                  style={{ backgroundColor: `${badge.color}20`, color: badge.color }}
                >
                  {badge.issuer}
                </span>
                
                <p className="text-slate-400 text-xs leading-relaxed relative z-10">
                  {badge.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

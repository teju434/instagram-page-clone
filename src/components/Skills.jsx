import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sprout, Droplet, Layers, Settings, Compass, Radio, 
  Send, Leaf, BarChart2, FileText, Activity 
} from 'lucide-react';

export default function Skills() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const skillsList = [
    { name: 'Precision Farming', icon: Sprout, color: '#10b981' },
    { name: 'Soil Science', icon: Layers, color: '#f59e0b' },
    { name: 'Irrigation Systems', icon: Droplet, color: '#0088ff' },
    { name: 'Crop Production', icon: Activity, color: '#10b981' },
    { name: 'Agri Machinery', icon: Settings, color: '#e2e8f0' },
    { name: 'Field Management', icon: Compass, color: '#ff2d55' },
    { name: 'Data Collection', icon: Radio, color: '#0088ff' },
    { name: 'Marketing Strategy', icon: Send, color: '#ff2d55' },
    { name: 'Sustainability', icon: Leaf, color: '#10b981' },
    { name: 'Data Analysis', icon: BarChart2, color: '#0088ff' },
    { name: 'MS Office', icon: FileText, color: '#94a3b8' },
  ];

  return (
    <section
      id="skills"
      className="relative min-h-screen py-24 bg-[#05060b] flex items-center justify-center overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-web-background opacity-15 pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-spidey-blue/5 rounded-full filter blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-spidey-red/5 rounded-full filter blur-[100px] pointer-events-none z-0" />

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
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-spidey-red to-spidey-blue">Abilities</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-spidey-blue to-spidey-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Honeycomb grid layout */}
        <div className="hex-grid">
          {skillsList.map((skill, index) => {
            const Icon = skill.icon;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={skill.name}
                className="hex-card group clickable"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Custom inner glow and particle sparklers */}
                {isHovered && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
                    {/* Glowing background ring */}
                    <div
                      className="absolute inset-0 opacity-20 filter blur-sm"
                      style={{ backgroundColor: skill.color }}
                    />
                    
                    {/* Web sparklers */}
                    {Array.from({ length: 4 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-white shadow-[0_0_8px_#ffffff]"
                        initial={{
                          x: 75,
                          y: 43,
                          opacity: 1,
                          scale: 0.5,
                        }}
                        animate={{
                          x: 75 + (Math.random() - 0.5) * 80,
                          y: 43 + (Math.random() - 0.5) * 60,
                          opacity: 0,
                          scale: 1.2,
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.6 + Math.random() * 0.4,
                          ease: 'easeOut',
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Skill Hexagon Content */}
                <div className="relative z-20 flex flex-col items-center justify-center text-center p-3 select-none">
                  {/* Icon */}
                  <div
                    className="mb-2 transition-transform duration-300 group-hover:scale-110"
                    style={{ color: isHovered ? '#ffffff' : skill.color }}
                  >
                    <Icon size={24} className="stroke-[1.5]" />
                  </div>

                  {/* Name */}
                  <span className="font-display font-bold text-[10px] md:text-[11px] tracking-wider uppercase text-slate-200 text-center">
                    {skill.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

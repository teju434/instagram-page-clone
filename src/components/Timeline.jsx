import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, Award, ChevronDown, ChevronUp } from 'lucide-react';

export default function Timeline() {
  const [expandedId, setExpandedId] = useState(1); // First item expanded by default

  const timelineData = [
    {
      id: 1,
      type: 'work',
      title: "Marketing Development Officer",
      institution: "IPL BIOLOGICALS LIMITED, Madanapalli",
      date: "11/2025 - Present",
      description: "Leading field marketing campaigns to expand brand visibility of bio-stimulants. Educating farmers on crop microbiology, demonstrating eco-friendly yield solutions, and managing product distribution networks.",
      icon: Briefcase,
      color: "#ff2d55"
    },
    {
      id: 2,
      type: 'education',
      title: "B.Sc. Agriculture (Honours)",
      institution: "Sri Manakula Vinayagar Engineering College, Puducherry",
      date: "08/2021 - 08/2025",
      description: "Completed comprehensive field coursework in Soil Chemistry, Agronomy, Precision Irrigation, and Agricultural Mechanization. Achieved a cumulative CGPA of 7.01.",
      icon: GraduationCap,
      color: "#0088ff"
    },
    {
      id: 3,
      type: 'education',
      title: "Board of Intermediate Education: Bi.P.C",
      institution: "Sri Madanapalli Jr. College, Madanapalli",
      date: "06/2019 - 03/2021",
      description: "Focused on biological sciences, chemistry, and plant physics. Completed Board exams scoring 810 out of 1000 marks.",
      icon: GraduationCap,
      color: "#10b981"
    },
    {
      id: 4,
      type: 'education',
      title: "Board of Secondary Education: 10th Class",
      institution: "Narayana English Medium High School, Madanapalli",
      date: "06/2018 - 03/2019",
      description: "Secondary high school syllabus. Achieved an outstanding score of 9.7 GPA.",
      icon: Award,
      color: "#f59e0b"
    }
  ];

  const handleToggle = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="timeline"
      className="relative min-h-screen py-24 bg-[#070912] flex items-center justify-center overflow-hidden"
    >
      {/* Interactive web mesh background */}
      <div className="absolute inset-0 bg-web-background opacity-10 pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-spidey-red/5 rounded-full filter blur-[80px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        {/* Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-4xl md:text-5xl uppercase text-white tracking-widest"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-spidey-blue to-spidey-red">Journey</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-spidey-blue to-spidey-red mx-auto mt-4 rounded-full" />
          <p className="text-xs uppercase tracking-widest text-slate-500 mt-6">
            Tap on any timeline node or card to inspect complete details
          </p>
        </div>

        {/* Pure CSS Responsive Timeline Container */}
        <div className="relative border-l border-white/10 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:-translate-x-1/2 md:before:top-0 md:before:bottom-0 md:before:w-[2px] md:before:bg-gradient-to-b md:before:from-spidey-red md:before:via-[#0088ff] md:before:to-agri-green md:before:opacity-30">
          
          {timelineData.map((item, index) => {
            const ItemIcon = item.icon;
            const isExpanded = expandedId === item.id;

            return (
              <div
                key={item.id}
                className="relative pl-8 md:pl-0 md:w-full flex flex-col md:flex-row md:even:flex-row-reverse items-center justify-between mb-12 group"
              >
                {/* Node Connection Dot */}
                <button
                  onClick={() => handleToggle(item.id)}
                  className="absolute left-[-13px] md:left-1/2 md:-translate-x-1/2 top-4 w-6 h-6 rounded-full bg-slate-900 border-2 flex items-center justify-center text-slate-400 shadow-md transition-all duration-300 z-20 hover:scale-125 clickable"
                  style={{
                    borderColor: isExpanded ? item.color : 'rgba(255,255,255,0.15)',
                    color: isExpanded ? item.color : '#94a3b8',
                    boxShadow: isExpanded ? `0 0 15px ${item.color}` : 'none'
                  }}
                >
                  <ItemIcon size={10} />
                </button>

                {/* Left/Alternating Interactive Card */}
                <motion.div 
                  layout
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="w-full md:w-[45%] z-10"
                >
                  <div
                    onClick={() => handleToggle(item.id)}
                    className="glass-panel p-6 rounded-2xl border transition-all duration-300 cursor-pointer clickable relative overflow-hidden select-none hover:bg-slate-900/60"
                    style={{
                      borderColor: isExpanded ? `${item.color}50` : 'rgba(255,255,255,0.05)',
                      boxShadow: isExpanded 
                        ? `0 0 25px ${item.color}15, inset 0 0 10px ${item.color}05`
                        : '0 8px 32px 0 rgba(0, 0, 0, 0.4)'
                    }}
                  >
                    {/* Active Corner Accent Glow */}
                    {isExpanded && (
                      <div 
                        className="absolute top-0 right-0 w-2 h-2 rounded-bl-lg"
                        style={{ backgroundColor: item.color }}
                      />
                    )}

                    <div className="flex items-center justify-between gap-4 mb-2.5">
                      <span 
                        className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                        style={{ 
                          backgroundColor: isExpanded ? `${item.color}25` : 'rgba(255,255,255,0.05)', 
                          color: isExpanded ? item.color : '#94a3b8' 
                        }}
                      >
                        {item.date}
                      </span>
                      <div className="text-slate-500 hover:text-white transition-colors">
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </div>
                    </div>

                    <h3 className="font-display font-black text-lg text-white uppercase tracking-tight mb-1">
                      {item.title}
                    </h3>
                    <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mb-3">
                      {item.institution}
                    </h4>

                    {/* Expandable description block */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <p className="text-slate-300 text-xs leading-relaxed pt-3 border-t border-white/5">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* Empty Space spacer on Desktop to maintain centering balance */}
                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

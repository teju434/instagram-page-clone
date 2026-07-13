import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap } from 'lucide-react';

function Counter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px 0px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      
      setCount(Math.floor(progressRatio * end));

      if (progressRatio < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="font-display font-black text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-spidey-red to-agri-green">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: '-200px 0px' });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen py-24 bg-[#070912] flex items-center justify-center overflow-hidden"
    >
      {/* Growing Vines SVG Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg className="w-full h-full" viewBox="0 0 800 800" preserveAspectRatio="none">
          {/* Main growing vine path */}
          <motion.path
            d="M -50,400 Q 150,200 300,500 T 700,300 T 900,600"
            fill="none"
            stroke={isInView ? "#10b981" : "#ff2d55"}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 3.5, ease: 'easeInOut' }}
          />
          {/* Side vine 1 */}
          <motion.path
            d="M 150,280 Q 250,150 400,200"
            fill="none"
            stroke="#0088ff"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 2.5, delay: 1, ease: 'easeInOut' }}
          />
          {/* Leaves emerging along path */}
          {isInView && (
            <>
              {/* Leaf 1 */}
              <motion.path
                d="M 300,500 Q 280,470 300,450 Q 320,470 300,500"
                fill="#10b981"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2, duration: 0.5 }}
              />
              {/* Leaf 2 */}
              <motion.path
                d="M 500,400 Q 520,380 540,400 Q 520,420 500,400"
                fill="#10b981"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2.5, duration: 0.5 }}
              />
              {/* Leaf 3 */}
              <motion.path
                d="M 700,300 Q 690,260 720,270 Q 730,310 700,300"
                fill="#10b981"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 3, duration: 0.5 }}
              />
            </>
          )}
        </svg>
      </div>

      {/* Cyber/Spidey background web grid */}
      <div className="absolute inset-0 bg-web-background opacity-10 pointer-events-none z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-4xl md:text-5xl uppercase text-white tracking-widest"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-spidey-blue to-agri-green">Myself</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-spidey-red to-agri-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Picture / Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel rounded-2xl p-6 flex flex-col items-center justify-center border border-white/5 shadow-2xl relative overflow-hidden group glow-card"
          >
            {/* Corner glowing lines */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-spidey-red opacity-40 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-agri-green opacity-40 group-hover:opacity-100 transition-opacity" />

            <div className="relative w-44 h-44 rounded-full p-1 bg-gradient-to-tr from-spidey-red via-[#ff4d6d] to-agri-green mb-6 shadow-[0_0_20px_rgba(255,45,85,0.2)]">
              <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden flex items-center justify-center">
                {/* Standard handsome avatar or graphic representing our Agri Hero */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-24 h-24 text-slate-400">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>

            <h3 className="font-display font-black text-xl text-white uppercase mb-1">
              S. Prasanth
            </h3>
            <p className="text-xs text-agri-green font-bold tracking-widest uppercase mb-4">
              Agri Officer
            </p>

            <div className="w-full space-y-3.5 text-xs text-slate-400 border-t border-white/5 pt-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5"><GraduationCap size={14} className="text-spidey-blue" /> Degree:</span>
                <span className="text-white font-medium">B.Sc. Agriculture (Hons)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5"><Briefcase size={14} className="text-spidey-red" /> Current Role:</span>
                <span className="text-white font-medium">Marketing Dev Officer</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5"><Calendar size={14} className="text-agri-green" /> Experience:</span>
                <span className="text-white font-medium">IPL Biologicals Ltd</span>
              </div>
            </div>
          </motion.div>

          {/* Description Text & Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 glass-panel rounded-2xl p-8 border border-white/5 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display font-black text-2xl text-white uppercase mb-4">
                Fieldwork, Science & Technology
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base mb-6">
                I am a passionate B.Sc. Agriculture (Hons) graduate from <span className="text-white font-semibold">Sri Manakula Vinayagar Engineering College</span> specializing in advanced crop production models, sustainable farming practices, and precision irrigation design. 
              </p>
              <p className="text-slate-400 leading-relaxed text-sm mb-6">
                With real-world experience as a Marketing Development Officer at <span className="text-white font-semibold">IPL Biologicals Limited</span>, I bridge the gap between technical agricultural products and farmers. I love combining ecological methods and sustainable practices to foster high-yielding eco-friendly farming.
              </p>
            </div>

            {/* Stats Counters */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-white/5">
              <div className="flex flex-col">
                <Counter end={8} suffix="+" />
                <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">Certificates</span>
              </div>
              <div className="flex flex-col">
                <Counter end={6} suffix="+" />
                <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">Workshops</span>
              </div>
              <div className="flex flex-col">
                <Counter end={1} suffix="" />
                <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">Internship</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

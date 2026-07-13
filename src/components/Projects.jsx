import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Cpu, Globe, CloudRain, Sun } from 'lucide-react';

export default function Projects() {
  const [activeModal, setActiveModal] = useState(null);
  
  // Custom project list
  const projects = [
    {
      id: 1,
      title: "IoT Precision Irrigation System",
      shortDesc: "Automated solar-powered drip irrigation system with IoT sensor feedback.",
      longDesc: "This project engineered a self-sustaining drip irrigation loop. Using capacitive soil moisture probes and a low-power microcontroller, it checks soil moisture levels and triggers water pumps only when needed. Data is pushed to an IoT dashboard for remote crop management, reducing water consumption by 40%.",
      image: CloudRain,
      tech: ["Arduino", "IoT Cloud", "Sensors", "Solar Power"],
      color: "#0088ff",
      role: "Lead Hardware Designer"
    },
    {
      id: 2,
      title: "GIS Crop Health Mapping",
      shortDesc: "Spectral drone analysis mapping NDVI vegetation index for disease vectors.",
      longDesc: "Developed a spatial data mapping framework. Aerial drone flights captured multi-spectral camera outputs. A Python data pipeline processed red/near-infrared bands to calculate NDVI indexes, highlighting early stages of crop stress and fungal vectors before they became visible to the naked eye.",
      image: Globe,
      tech: ["QGIS", "Python", "Remote Sensing", "Drones"],
      color: "#ff2d55",
      role: "Data Analyst & GIS Pilot"
    },
    {
      id: 3,
      title: "Bio-Fertilizer Campaign Hub",
      shortDesc: "Field demonstration dashboard tracking organic yields and farmer engagement.",
      longDesc: "Created during the marketing tenure at IPL Biologicals. Built a detailed database and visualization dashboard monitoring field trials comparing chemical fertilizer yields against bio-fertilizer groups. Resulted in high visual data to prove organic effectiveness, boosting product conversions by 28%.",
      image: Cpu,
      tech: ["Data Analytics", "Excel dashboards", "Field Strategy"],
      color: "#10b981",
      role: "Marketing Development Officer"
    },
    {
      id: 4,
      title: "Automated Hydroponic Greenhouse",
      shortDesc: "Vertical farm rack system regulating pH, nutrient dosing, and LED light cycles.",
      longDesc: "Engineered a closed-loop urban agriculture vertical farming rack. Microcontrollers continuously sample pH and electroconductivity (EC) levels, adjusting dosage peristaltic pumps autonomously. Broad-spectrum LED tubes run on specialized photosynthetic cycles to optimize growth rate.",
      image: Sun,
      tech: ["Automation", "Hydroponics", "Hardware Engineering"],
      color: "#f59e0b",
      role: "Systems Architect"
    }
  ];

  // 3D Card tilt handler using mouse move coordinates
  const handleMouseMove = (e, id) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    // Tilt values
    const angleX = -(y - yc) / 15;
    const angleY = (x - xc) / 15;
    
    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen py-24 bg-[#070912] flex items-center justify-center overflow-hidden"
    >
      {/* Background wiggles */}
      <div className="absolute inset-0 bg-web-background opacity-10 pointer-events-none z-0" />
      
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-spidey-red to-spidey-blue">Projects</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-spidey-red to-spidey-blue mx-auto mt-4 rounded-full" />
        </div>

        {/* Project cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((proj) => {
            const ProjIcon = proj.image;

            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: proj.id * 0.1 }}
                onMouseMove={(e) => handleMouseMove(e, proj.id)}
                onMouseLeave={handleMouseLeave}
                className="glass-panel rounded-2xl p-8 border border-white/5 shadow-2xl relative overflow-hidden transition-all duration-200 ease-out flex flex-col justify-between group clickable select-none hover:border-spidey-red/30"
              >
                {/* Rotating Border Glow Effect */}
                <div className="absolute inset-0 border border-transparent group-hover:border-spidey-red/20 rounded-2xl transition-all duration-300 pointer-events-none" />
                
                {/* Shine overlay */}
                <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/5 to-transparent rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between mb-6">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg"
                      style={{ backgroundColor: `${proj.color}20`, border: `1px solid ${proj.color}50` }}
                    >
                      <ProjIcon size={24} style={{ color: proj.color }} />
                    </div>
                    <span className="text-[10px] tracking-widest font-mono text-slate-500 uppercase">
                      {proj.role}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl text-white uppercase mb-4 tracking-tight group-hover:text-spidey-red transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {proj.shortDesc}
                  </p>
                </div>

                <div>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/5 text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* CTA button */}
                  <button
                    onClick={() => setActiveModal(proj)}
                    className="w-full py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider text-center text-white bg-white/5 border border-white/10 hover:bg-spidey-red hover:border-spidey-red transition-all duration-300 clickable hover:shadow-[0_0_15px_rgba(255,45,85,0.4)]"
                  >
                    View Details
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Details modal overlays */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/85 backdrop-blur-md">
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl bg-[#090b14] border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(255,45,85,0.15)] overflow-hidden"
            >
              {/* Corner tech line decoration */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-spidey-red to-spidey-blue" />

              {/* Close button */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 p-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-spidey-red hover:text-white transition-colors clickable text-slate-400"
              >
                <X size={18} />
              </button>

              <div className="mb-6 flex items-center gap-3.5">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                  style={{ backgroundColor: `${activeModal.color}20`, border: `1px solid ${activeModal.color}50` }}
                >
                  {React.createElement(activeModal.image, { size: 24, style: { color: activeModal.color } })}
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl text-white uppercase">
                    {activeModal.title}
                  </h3>
                  <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                    {activeModal.role}
                  </span>
                </div>
              </div>

              {/* Long description */}
              <p className="text-slate-300 text-sm leading-relaxed mb-6 pt-4 border-t border-white/5">
                {activeModal.longDesc}
              </p>

              {/* Tech list */}
              <div className="mb-6">
                <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-3">
                  Applied Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModal.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/5 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-white/5">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-spidey-red to-spidey-red-dark font-display font-bold text-xs uppercase tracking-wider text-white hover:shadow-[0_0_15px_#ff2d55] transition-all clickable"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

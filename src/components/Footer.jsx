import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  const [swingCount, setSwingCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSwingCount((prev) => prev + 1);
    }, 14000); // swings every 14s
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-[#05060b] pt-16 pb-8 border-t border-white/5 overflow-hidden">
      {/* Animated City Skyline */}
      <div className="absolute bottom-0 left-0 right-0 h-40 opacity-10 pointer-events-none z-0">
        <svg viewBox="0 0 1200 200" className="w-full h-full preserve-3d" preserveAspectRatio="none">
          <path
            d="M0 200V120H40V150H70V100H120V140H160V80H210V130H240V90H300V150H330V110H380V140H420V60H470V130H500V110H560V150H600V80H650V140H700V100H740V130H800V90H840V150H890V70H940V130H980V100H1020V140H1080V80H1120V130H1160V110H1200V200H0Z"
            fill="#ff2d55"
          />
          <path
            d="M0 200V140H20V160H50V120H90V150H140V110H190V150H220V110H270V160H310V130H350V150H400V90H450V150H490V120H530V160H570V110H620V150H670V120H720V160H770V110H820V140H860V160H900V120H950V150H1000V110H1050V150H1100V120H1150V160H1200V200H0Z"
            fill="#0088ff"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Spider-Man Swinging Silhouette */}
      <div className="absolute bottom-16 left-0 right-0 h-20 pointer-events-none z-10 overflow-hidden">
        <div key={swingCount} className="animate-spider-swing absolute top-0 left-0 w-[50px] h-[50px] text-spidey-red">
          <svg viewBox="0 0 100 100" fill="currentColor" className="w-12 h-12 drop-shadow-[0_0_8px_#ff2d55]">
            {/* Swinging Spider-Man vector silhouette */}
            <path d="M50 0 L 50 40 M 50 40 Q 60 50 50 65 L 45 80 L 35 90 M 50 65 L 55 80 L 65 90 M 50 50 L 30 40 L 15 35 M 50 50 L 70 42 L 85 45" stroke="currentColor" strokeWidth="3" fill="none" />
            <circle cx="50" cy="50" r="8" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <h3 className="font-display text-lg font-black uppercase text-white mb-4">
              SETTIPALLI <span className="text-spidey-red">PRASANTH</span>
            </h3>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              B.Sc. Agriculture Graduate and marketing developer specializing in crop protection, precision systems, and ecological agriculture innovations.
            </p>
          </div>

          {/* Connected Socials */}
          <div className="flex flex-col items-center justify-center relative">
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-slate-300 mb-6">
              Connect With Me
            </h4>
            
            {/* Web Strands Connectors for Social Icons */}
            <div className="relative flex items-center justify-center gap-8 w-64 h-12">
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                {/* Connecting Web Lines */}
                <line x1="20%" y1="50%" x2="50%" y2="50%" stroke="#ff2d55" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="50%" y1="50%" x2="80%" y2="50%" stroke="#0088ff" strokeWidth="1" strokeDasharray="3,3" />
                <path d="M 50 0 Q 80 25 80 50" fill="none" stroke="#ff2d55" strokeWidth="0.5" />
                <path d="M 120 0 Q 150 25 150 50" fill="none" stroke="#0088ff" strokeWidth="0.5" />
              </svg>

              <a
                href="mailto:Sprasanth.hdv45@gmail.com"
                className="w-10 h-10 rounded-full border border-[#ff2d55]/30 bg-spidey-card flex items-center justify-center text-white hover:text-spidey-red hover:border-spidey-red transition-all duration-300 hover:shadow-[0_0_15px_#ff2d55] clickable relative z-10"
                title="Email"
              >
                <Mail size={18} />
              </a>

              <a
                href="http://www.linkedin.com/in/settipalli-prasanth-91494b2ba"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 bg-spidey-card flex items-center justify-center text-white hover:text-spidey-blue hover:border-spidey-blue transition-all duration-300 hover:shadow-[0_0_15px_#0088ff] clickable relative z-10"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              <a
                href="tel:9966112585"
                className="w-10 h-10 rounded-full border border-white/10 bg-spidey-card flex items-center justify-center text-white hover:text-agri-green hover:border-agri-green transition-all duration-300 hover:shadow-[0_0_15px_#10b981] clickable relative z-10"
                title="Phone"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Info / Location */}
          <div className="flex flex-col md:items-end text-sm text-slate-400">
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-slate-300 mb-4 md:text-right">
              Quick Details
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-center md:justify-end gap-2">
                <MapPin size={14} className="text-spidey-red" />
                <span>Tharigonda, Andhra Pradesh, India</span>
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <Mail size={14} className="text-spidey-blue" />
                <span>Sprasanth.hdv45@gmail.com</span>
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <Phone size={14} className="text-agri-green" />
                <span>+91 9966112585</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Love */}
        <div className="border-t border-white/5 pt-8 mt-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Settipalli Prasanth. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            Made with <Heart size={12} className="text-spidey-red fill-spidey-red animate-[pulse_1s_infinite]" /> for your Friendly Neighborhood Agri Hero
          </div>
        </div>
      </div>
    </footer>
  );
}

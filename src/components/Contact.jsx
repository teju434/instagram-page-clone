import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [easterEggOpen, setEasterEggOpen] = useState(false);
  const [shootWeb, setShootWeb] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    
    setStatus('sending');
    setShootWeb(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/Sprasanth.hdv45@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Message: formData.message
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setShootWeb(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-24 bg-[#05060b] flex items-center justify-center overflow-hidden"
    >
      {/* Background Night Skyline */}
      <div className="absolute bottom-0 left-0 right-0 h-56 opacity-5 pointer-events-none z-0">
        <svg viewBox="0 0 1200 200" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0 200V120H40V150H70V100H120V140H160V80H210V130H240V90H300V150H330V110H380V140H420V60H470V130H500V110H560V150H600V80H650V140H700V100H740V130H800V90H840V150H890V70H940V130H980V100H1020V140H1080V80H1120V130H1160V110H1200V200H0Z" fill="#ff2d55" />
        </svg>
      </div>

      {/* Cyber/Spidey background web grid */}
      <div className="absolute inset-0 bg-web-background opacity-15 pointer-events-none z-0" />

      {/* Hanging Web SVG Strings supporting the card */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[480px] h-[150px] pointer-events-none z-10 hidden sm:block">
        <svg className="w-full h-full overflow-visible opacity-50">
          {/* Main supporting lines from screen top to card corners */}
          <line x1="0" y1="0" x2="60" y2="150" stroke="#ffffff" strokeWidth="1.2" />
          <line x1="480" y1="0" x2="420" y2="150" stroke="#ffffff" strokeWidth="1.2" />
          {/* Linking loops */}
          <path d="M 60 150 Q 240 180 420 150" fill="none" stroke="#ffffff" strokeWidth="0.8" />
          <path d="M 120 70 Q 240 100 360 70" fill="none" stroke="#ff2d55" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-20 max-w-xl mx-auto px-6 w-full pt-16">
        {/* Title */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-4xl md:text-5xl uppercase text-white tracking-widest"
          >
            Shoot a <span className="text-transparent bg-clip-text bg-gradient-to-r from-spidey-red to-spidey-blue">Message</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-spidey-red to-spidey-blue mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Form Suspended Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          className="glass-panel rounded-2xl p-8 border border-white/5 shadow-2xl relative"
        >
          {/* Top border glow */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-spidey-red to-spidey-blue" />

          {/* Web Shoot Animating Path */}
          {shootWeb && (
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-4 h-[600px] pointer-events-none z-30">
              <svg className="w-full h-full overflow-visible">
                <motion.line
                  x1="2"
                  y1="50"
                  x2="2"
                  y2="-500"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
                <motion.circle
                  cx="2"
                  cy="-500"
                  r="6"
                  fill="#0088ff"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.4 }}
                />
              </svg>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#0d1121]/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-spidey-red focus:shadow-[0_0_15px_rgba(255,45,85,0.25)] transition-all duration-300 clickable"
                placeholder="Peter Parker"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#0d1121]/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-spidey-blue focus:shadow-[0_0_15px_rgba(0,136,255,0.25)] transition-all duration-300 clickable"
                placeholder="peter.parker@dailybugle.com"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Field Message
              </label>
              <textarea
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#0d1121]/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-spidey-red focus:shadow-[0_0_15px_rgba(255,45,85,0.25)] transition-all duration-300 clickable resize-none"
                placeholder="Type your message about precision agriculture, soil health, or crop trials..."
              />
            </div>

            {/* Submission Status Alerts */}
            {status === 'success' && (
              <div className="flex items-center gap-2 text-xs text-agri-green bg-agri-green/5 border border-agri-green/20 rounded-xl p-3.5">
                <CheckCircle2 size={16} />
                <span>Web-shoot successful! Your message has been sent to Settipalli.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="flex items-center gap-2 text-xs text-spidey-red bg-spidey-red/5 border border-spidey-red/20 rounded-xl p-3.5">
                <AlertCircle size={16} />
                <span>Error! Please fill out all fields before firing your message web.</span>
              </div>
            )}

            {/* Send Web Button */}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-spidey-red to-spidey-red-dark hover:from-spidey-blue hover:to-spidey-blue-dark transition-all duration-300 font-display font-bold text-xs uppercase tracking-widest text-white flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(255,45,85,0.45)] clickable"
            >
              {status === 'sending' ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  />
                  <span>Firing Web Shooter...</span>
                </>
              ) : (
                <>
                  <Send size={14} className="-rotate-12" />
                  <span>Send Message (Web-Shoot)</span>
                </>
              )}
            </button>
          </form>

          {/* Crawling Spider Easter Egg */}
          <div className="mt-8 flex justify-center border-t border-white/5 pt-5">
            <button
              onClick={() => setEasterEggOpen(true)}
              className="flex items-center gap-2 text-[10px] text-slate-500 hover:text-spidey-red tracking-widest font-mono uppercase transition-colors clickable"
              title="Click the Spider for an easter egg"
            >
              {/* Spider Vector */}
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 animate-pulse">
                <circle cx="12" cy="12" r="2.5" />
                <ellipse cx="12" cy="7.5" rx="1.5" ry="1.5" />
                <path d="M9.5 12C7.5 12 5.5 11 4.5 9 M9.5 13C6.5 14 5 15.5 4 17.5" stroke="currentColor" strokeWidth="1" />
                <path d="M14.5 12C16.5 12 18.5 11 19.5 9 M14.5 13C17.5 14 19 15.5 20 17.5" stroke="currentColor" strokeWidth="1" />
              </svg>
              <span>Friendly Spider Node</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Easter Egg Popup overlay */}
      <AnimatePresence>
        {easterEggOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-[#0d1121] border border-spidey-red/30 rounded-2xl p-8 text-center shadow-[0_0_35px_rgba(255,45,85,0.25)]"
            >
              <h4 className="font-display font-black text-lg text-spidey-red uppercase mb-4 tracking-wider">
                🕷️ Spider-Node Activated
              </h4>
              <p className="text-white text-base font-semibold leading-relaxed mb-6 font-display italic">
                "With great crops comes great responsibility."
              </p>
              <p className="text-slate-400 text-xs mb-8">
                - Your Friendly Neighborhood Agri Hero
              </p>
              <button
                onClick={() => setEasterEggOpen(false)}
                className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-white font-display font-bold text-xs uppercase tracking-wider hover:bg-spidey-red hover:border-spidey-red transition-all clickable"
              >
                Close Connection
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

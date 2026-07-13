import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Component Imports
import Loader from './components/Loader';
import WebCursor from './components/WebCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Showcase from './components/Showcase';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* 1. Custom Interactive Spider Web Cursor */}
      <WebCursor />

      {/* 2. Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader key="loader-screen" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* 3. Main Portfolio Layout */}
      {!isLoading && (
        <div className="relative min-h-screen bg-spidey-dark text-slate-100 overflow-x-hidden selection:bg-spidey-red/30 selection:text-white">
          {/* Transparent sticky header */}
          <Navbar />

          {/* Individual Portfolio Sections */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Showcase />
            <Timeline />
            <Contact />
          </main>

          {/* Footer with credit tags & active swinging spider */}
          <Footer />
        </div>
      )}
    </>
  );
}

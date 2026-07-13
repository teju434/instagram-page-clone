import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  
  // Typing animation text state
  const typingTexts = [
    "Hello, I'm Settipalli Prasanth",
    "Agriculture Graduate",
    "Future Agri Innovator",
    "Nature + Technology",
    "Your Friendly Neighborhood Agri Hero"
  ];
  
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Typewriter effect
  useEffect(() => {
    const handleType = () => {
      const currentFullText = typingTexts[textIndex];
      
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        
        if (displayText === currentFullText) {
          // Pause at full word
          setTypingSpeed(2000);
          setIsDeleting(true);
        } else {
          setTypingSpeed(80 + Math.random() * 50);
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        
        if (displayText === '') {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
          setTypingSpeed(500);
        } else {
          setTypingSpeed(40);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex, typingSpeed]);

  // Canvas particle physics & web wiggles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Mouse tracker
    const mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Fireflies / Pollen particles
    const particles = [];
    const particleCount = 45;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -Math.random() * 1.2 - 0.2, // always drift upwards like pollen
        alpha: Math.random() * 0.6 + 0.2,
        decay: Math.random() * 0.005 + 0.002,
        color: Math.random() > 0.6 ? '#10b981' : '#f59e0b', // green (nature) + gold (firefly)
      });
    }

    // Corner Webs Definition
    // Top-Left and Top-Right web anchors
    const webAnchors = {
      tl: { x: 0, y: 0, anchors: [] },
      tr: { x: canvas.width, y: 0, anchors: [] }
    };

    const initWebs = () => {
      webAnchors.tl.anchors = [];
      webAnchors.tr.anchors = [];
      const linesCount = 8;
      
      // Top-Left web
      for (let i = 0; i <= linesCount; i++) {
        const angle = (i * (90 / linesCount) * Math.PI) / 180;
        const length = 150 + Math.random() * 30;
        webAnchors.tl.anchors.push({
          x: length * Math.cos(angle),
          y: length * Math.sin(angle),
          origX: length * Math.cos(angle),
          origY: length * Math.sin(angle)
        });
      }

      // Top-Right web
      for (let i = 0; i <= linesCount; i++) {
        const angle = (180 - i * (90 / linesCount)) * Math.PI / 180;
        const length = 150 + Math.random() * 30;
        webAnchors.tr.anchors.push({
          x: canvas.width + length * Math.cos(angle),
          y: length * Math.sin(angle),
          origX: canvas.width + length * Math.cos(angle),
          origY: length * Math.sin(angle)
        });
      }
    };
    initWebs();

    // Swing silhouette state
    let swingSpider = {
      active: false,
      progress: 0,
      speed: 0.008,
      anchorX: canvas.width / 2,
      anchorY: -50,
      length: 300,
      angleRange: Math.PI / 3, // 60 deg swing
    };

    const triggerSwing = () => {
      swingSpider.active = true;
      swingSpider.progress = 0;
      swingSpider.anchorX = Math.random() * (canvas.width - 400) + 200;
    };

    // Swing randomly every 8 to 12 seconds
    const swingInterval = setInterval(triggerSwing, 9000);

    // Animation Loop
    let animationId;
    const animate = () => {
      // Create sunset skyline gradient background
      const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      skyGrad.addColorStop(0, '#05060b');
      skyGrad.addColorStop(0.5, '#0c0f24');
      skyGrad.addColorStop(0.8, '#1b0e22'); // sunset violet
      skyGrad.addColorStop(1, '#ff3b3020'); // glowing sunset red haze at horizon
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw City Skyline in Background
      ctx.fillStyle = '#06070d';
      // Basic silhouette layout
      const buildingWidths = [120, 90, 160, 100, 140, 80, 150, 110, 130];
      let currentX = 0;
      buildingWidths.forEach((w, idx) => {
        const h = idx % 2 === 0 ? canvas.height * 0.45 : canvas.height * 0.35;
        ctx.fillRect(currentX, canvas.height - h, w, h);
        
        // Draw tiny windows in buildings
        ctx.fillStyle = '#fef3c720';
        for (let wx = currentX + 15; wx < currentX + w - 15; wx += 25) {
          for (let wy = canvas.height - h + 30; wy < canvas.height - 20; wy += 40) {
            if (Math.random() > 0.35) {
              ctx.fillRect(wx, wy, 4, 8);
            }
          }
        }
        ctx.fillStyle = '#06070d';
        currentX += w + 20;
      });

      // Update and draw pollen & firefly particles
      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        
        // Wrap around
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0 || p.x > canvas.width) {
          p.x = Math.random() * canvas.width;
        }

        // Draw glowing particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      });

      // Draw and update Corner Webs with elastic mouse response
      const drawWeb = (originX, originY, anchors, color) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.6;
        ctx.globalAlpha = 0.45;

        // Update anchor wiggles based on mouse proximity
        anchors.forEach((node) => {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 200) {
            const force = (200 - dist) / 200 * 18; // shift up to 18px
            const angle = Math.atan2(dy, dx);
            node.x += (node.origX + Math.cos(angle) * force - node.x) * 0.1;
            node.y += (node.origY + Math.sin(angle) * force - node.y) * 0.1;
          } else {
            // snap back to place
            node.x += (node.origX - node.x) * 0.08;
            node.y += (node.origY - node.y) * 0.08;
          }
        });

        // 1. Draw web spokes
        anchors.forEach((node) => {
          ctx.beginPath();
          ctx.moveTo(originX, originY);
          ctx.lineTo(node.x, node.y);
          ctx.stroke();
        });

        // 2. Draw connecting web swags (circles concentric)
        const subdivisions = 5;
        for (let j = 1; j <= subdivisions; j++) {
          const ratio = j / subdivisions;
          ctx.beginPath();
          anchors.forEach((node, idx) => {
            const nextNode = anchors[(idx + 1) % anchors.length];
            const px = originX + (node.x - originX) * ratio;
            const py = originY + (node.y - originY) * ratio;
            
            // Do not link back from last to first to keep arc open
            if (idx === 0) {
              ctx.moveTo(px, py);
            } else {
              const prevNode = anchors[idx - 1];
              const prevPx = originX + (prevNode.x - originX) * ratio;
              const prevPy = originY + (prevNode.y - originY) * ratio;
              
              // Curve slightly for natural web sagging
              const ctrlX = (px + prevPx) / 2 + (originY - py) * 0.03;
              const ctrlY = (py + prevPy) / 2 + (px - originX) * 0.03;
              ctx.quadraticCurveTo(ctrlX, ctrlY, px, py);
            }
          });
          ctx.stroke();
        }
        ctx.restore();
      };

      drawWeb(0, 0, webAnchors.tl.anchors, '#ff2d55');
      drawWeb(canvas.width, 0, webAnchors.tr.anchors, '#0088ff');

      // Update & Draw Swinging Spider-Man Silhouette
      if (swingSpider.active) {
        swingSpider.progress += swingSpider.speed;
        if (swingSpider.progress > 1) {
          swingSpider.active = false;
        } else {
          // Pendulum swing formulas
          const theta = -swingSpider.angleRange / 2 + swingSpider.progress * swingSpider.angleRange;
          const sX = swingSpider.anchorX + swingSpider.length * Math.sin(theta);
          const sY = swingSpider.anchorY + swingSpider.length * Math.cos(theta);

          ctx.save();
          // Draw web strand from anchor point to swinging figure
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = 0.5;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(swingSpider.anchorX, swingSpider.anchorY);
          ctx.lineTo(sX, sY);
          ctx.stroke();

          // Draw spider silhouette
          ctx.translate(sX, sY);
          ctx.rotate(-theta); // align body with web rope
          ctx.fillStyle = '#ff2d55';
          ctx.shadowColor = '#ff2d55';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(0, 0, 8, 0, Math.PI * 2); // head
          ctx.arc(0, 14, 12, 0, Math.PI * 2); // torso
          ctx.fill();
          
          // Small legs
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-6, 8); ctx.lineTo(-18, 2);
          ctx.moveTo(6, 8); ctx.lineTo(18, 2);
          ctx.moveTo(-8, 16); ctx.lineTo(-20, 22);
          ctx.moveTo(8, 16); ctx.lineTo(20, 22);
          ctx.stroke();
          
          ctx.restore();
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(swingInterval);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleScrollToAbout = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Interactive canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover z-0" />

      {/* Grid cyber layer overlay */}
      <div className="absolute inset-0 bg-web-background opacity-20 pointer-events-none z-0" />

      {/* Main content grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Animated badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full border border-spidey-red/20 bg-spidey-red/5 backdrop-blur-md shadow-[0_0_15px_rgba(255,45,85,0.1)] text-xs font-bold tracking-widest text-[#ff2d55] uppercase"
        >
          <Sparkles size={12} className="animate-spin" />
          Agriculture & Tech Synergy
        </motion.div>

        {/* Name with custom glitch style */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="font-display font-black text-5xl md:text-8xl tracking-tight text-white mb-4 uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
        >
          Settipalli <span className="text-transparent bg-clip-text bg-gradient-to-r from-spidey-red via-[#ff4d6d] to-spidey-blue">Prasanth</span>
        </motion.h1>

        {/* Dynamic Typewriter text */}
        <div className="h-10 md:h-14 mb-10 flex items-center justify-center">
          <p className="font-display font-bold text-xl md:text-3xl text-slate-300 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]">
            {displayText}
            <span className="w-1 h-6 md:h-8 inline-block bg-spidey-red ml-1 animate-[pulse_1s_infinite]" />
          </p>
        </div>

        {/* Paragraph description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-sm md:text-base text-slate-400 max-w-2xl leading-relaxed mb-12 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
        >
          B.Sc. Agriculture Graduate specializing in crop production systems, sustainable field operations, and marketing development. Blending modern techniques with agricultural wisdom.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-5"
        >
          <button
            onClick={handleScrollToAbout}
            className="w-48 py-4.5 px-6 rounded-xl font-display font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 text-white bg-gradient-to-r from-spidey-red to-spidey-red-dark hover:from-spidey-blue hover:to-spidey-blue-dark transition-all duration-300 shadow-[0_0_20px_rgba(255,45,85,0.4)] hover:shadow-[0_0_20px_rgba(0,136,255,0.4)] hover:-translate-y-1 clickable"
          >
            Explore Portfolio
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>

      {/* Floating Sunset Grid Line */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#05060b] to-transparent pointer-events-none z-10" />
    </section>
  );
}

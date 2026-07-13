import React, { useEffect, useRef, useState } from 'react';

export default function WebCursor() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [isMobile, setIsMobile] = useState(true);
  const [activeEasterEgg, setActiveEasterEgg] = useState(false);

  // Track if mouse is over clickable elements
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Check if device is desktop (min-width: 1024px)
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle state
    let particles = [];
    let clickBursts = [];

    // Track mouse coordinates
    const handleMouseMove = (e) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      
      // Emit web sparks trail
      if (Math.random() < 0.4) {
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          size: Math.random() * 2 + 1,
          color: Math.random() > 0.5 ? '#ff2d55' : '#0088ff',
          alpha: 1,
          life: 1,
          decay: Math.random() * 0.03 + 0.02
        });
      }
    };

    // Detect clickable hover
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('clickable');
      
      setIsHovered(!!isClickable);
    };

    // Handle clicks for web burst explosion
    const handleMouseDown = (e) => {
      // Create web burst lines
      const lineCount = 12;
      const lines = [];
      for (let i = 0; i < lineCount; i++) {
        const angle = (i * (360 / lineCount) * Math.PI) / 180;
        lines.push({
          angle: angle,
          length: 0,
          maxLength: Math.random() * 40 + 30,
          speed: Math.random() * 3 + 4,
          opacity: 1
        });
      }

      // Add concentric web rings that expand
      const rings = [
        { radius: 0, maxRadius: 25, speed: 2.5, opacity: 1 },
        { radius: 0, maxRadius: 40, speed: 3.5, opacity: 0.8 }
      ];

      clickBursts.push({
        x: e.clientX,
        y: e.clientY,
        lines: lines,
        rings: rings,
        life: 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);

    // Animation loop
    let animationId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Ease cursor position
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.2;
      mouse.y += (mouse.targetY - mouse.y) * 0.2;

      // 2. Draw web sparks particles
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 4;
        ctx.fill();
        ctx.restore();

        if (p.alpha <= 0) {
          particles.splice(idx, 1);
        }
      });

      // 3. Draw click web-burst explosions
      clickBursts.forEach((b, bIdx) => {
        let isAlive = false;

        // Draw radial web-burst strands
        b.lines.forEach((line) => {
          if (line.length < line.maxLength) {
            line.length += line.speed;
            isAlive = true;
          }
          line.opacity = Math.max(0, 1 - line.length / line.maxLength);
          
          const x2 = b.x + Math.cos(line.angle) * line.length;
          const y2 = b.y + Math.sin(line.angle) * line.length;

          ctx.save();
          ctx.globalAlpha = line.opacity;
          ctx.strokeStyle = '#ff2d55';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(b.x, b.y);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.restore();
        });

        // Draw concentric web rings
        b.rings.forEach((ring) => {
          if (ring.radius < ring.maxRadius) {
            ring.radius += ring.speed;
            isAlive = true;
          }
          ring.opacity = Math.max(0, 1 - ring.radius / ring.maxRadius);

          ctx.save();
          ctx.globalAlpha = ring.opacity;
          ctx.strokeStyle = '#0088ff';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          
          // Draw hexagonal or dodecagonal ring structure
          const sides = 12;
          for (let i = 0; i <= sides; i++) {
            const angle = (i * (360 / sides) * Math.PI) / 180;
            const rx = b.x + Math.cos(angle) * ring.radius;
            const ry = b.y + Math.sin(angle) * ring.radius;
            if (i === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
          }
          ctx.stroke();
          ctx.restore();
        });

        if (!isAlive) {
          clickBursts.splice(bIdx, 1);
        }
      });

      // 4. Draw Spider Cursor
      const radius = isHovered ? 12 : 6;
      
      // Draw outer target circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, radius + 4, 0, Math.PI * 2);
      ctx.strokeStyle = isHovered ? '#0088ff' : '#ff2d55';
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.6;
      ctx.stroke();
      ctx.restore();

      // Draw spider center body
      ctx.save();
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#ff2d55';
      ctx.shadowColor = '#ff2d55';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.restore();

      // Draw tiny stylized spider legs when hovered
      if (isHovered) {
        ctx.save();
        ctx.strokeStyle = '#0088ff';
        ctx.lineWidth = 0.8;
        
        const legOffsets = [
          { start: 0, mid: 25, end: 50 },
          { start: 40, mid: 65, end: 90 },
          { start: 140, mid: 115, end: 90 },
          { start: 180, mid: 155, end: 130 }
        ];

        // Draw left & right legs
        [1, -1].forEach((dir) => {
          legOffsets.forEach((angles) => {
            const aRad = (angles.start * Math.PI) / 180;
            const mRad = (angles.mid * Math.PI) / 180;
            
            const startX = mouse.x + 2 * dir;
            const startY = mouse.y;
            const midX = mouse.x + 8 * Math.cos(aRad) * dir;
            const midY = mouse.y + 8 * Math.sin(aRad);
            const endX = mouse.x + 12 * Math.cos(mRad) * dir;
            const endY = mouse.y + 12 * Math.sin(mRad);

            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.quadraticCurveTo(midX, midY, endX, endY);
            ctx.stroke();
          });
        });
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile, isHovered]);

  if (isMobile) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-50"
    />
  );
}

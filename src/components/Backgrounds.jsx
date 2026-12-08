import { useEffect, useMemo, useRef } from 'react';

export function FloatingDotsBackground({ count = 40 }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }).map((_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: `${Math.random() * 4 + 2}px`,
        delay: `${Math.random() * 10}s`,
        duration: `${Math.random() * 15 + 15}s`,
        pulseDuration: `${Math.random() * 3 + 2}s`,
      })),
    [count]
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {dots.map((dot) => (
        <div
          key={dot.id}
          className="absolute rounded-full bg-secondary shadow-[0_0_12px_rgba(0,255,136,0.6)] animate-float-up"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            animationDelay: dot.delay,
            animationDuration: dot.duration,
          }}
        >
          <div
            className="w-full h-full rounded-full bg-secondary animate-pulse-glow"
            style={{ animationDuration: dot.pulseDuration }}
          />
        </div>
      ))}
    </div>
  );
}

export function DottedWaveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let time = 0;
    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };

    const handleResize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.offsetWidth : window.innerWidth;
      canvas.height = parent ? parent.offsetHeight : 500;
    };

    const handleMouseMove = (e) => {
      targetMouse.x = e.clientX - window.innerWidth / 2;
      targetMouse.y = e.clientY - window.innerHeight / 2;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    const resizeTimer = setTimeout(handleResize, 100);
    handleResize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      mouse.x += (targetMouse.x - mouse.x) * 0.05;
      mouse.y += (targetMouse.y - mouse.y) * 0.05;
      time += 0.02;

      for (let row = 0; row < 15; row++) {
        for (let col = 0; col < 32; col++) {
          const x3d = (col - 16) * 60;
          const z3d = row * 60;
          let y3d = Math.sin(col * 0.3 + time) * 35 + Math.cos(row * 0.2 + time * 0.8) * 25 + 150;
          const scale = 800 / (800 + z3d);
          const px = x3d * scale + canvas.width / 2;
          const pyBase = y3d * scale + canvas.height / 2 - 50;

          const dx = px - (mouse.x + canvas.width / 2);
          const dy = pyBase - (mouse.y + canvas.height / 2);
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            const factor = (200 - dist) / 200;
            y3d -= factor * 40;
          }

          const py = y3d * scale + canvas.height / 2 - 50;
          const radius = Math.max(0.5, 2.5 * scale);
          const alpha = Math.max(0, 1 - Math.abs(col - 16) / 16) * Math.max(0, 1 - row / 15) * 0.9;

          if (alpha > 0.01) {
            ctx.beginPath();
            ctx.arc(px, py, radius * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 180, 216, ${alpha * 0.25})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 180, 216, ${alpha})`;
            ctx.fill();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-primary z-10" />
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-70 mix-blend-screen" />
    </div>
  );
}

export function RadialParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let time = 0;
    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };

    const handleResize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.offsetWidth : window.innerWidth;
      canvas.height = parent ? parent.offsetHeight : 600;
    };

    const handleMouseMove = (e) => {
      canvas.getBoundingClientRect();
      targetMouse.x = e.clientX - window.innerWidth / 2;
      targetMouse.y = e.clientY - window.innerHeight / 2;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    const resizeTimer = setTimeout(handleResize, 100);
    handleResize();

    const rings = [];
    for (let i = 1; i <= 16; i++) {
      rings.push(Math.floor(i * 3) + 6);
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      mouse.x += (targetMouse.x - mouse.x) * 0.05;
      mouse.y += (targetMouse.y - mouse.y) * 0.05;
      time -= 0.015;

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const maxRadius = Math.max(canvas.width, canvas.height) / 1.2;

      rings.forEach((count, ringIndex) => {
        const ringStep = maxRadius / 16;
        const baseRadius = (ringIndex + 1) * ringStep;

        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + time * 0.1 * (ringIndex % 2 === 0 ? 1 : -1);
          const r = baseRadius + Math.sin(baseRadius * 0.008 - time * 2) * 25;
          let px = cx + Math.cos(angle) * r;
          let py = cy + Math.sin(angle) * r;

          const norm = Math.max(0, (maxRadius - r) / maxRadius);
          const dx = px - (mouse.x + cx);
          const dy = py - (mouse.y + cy);
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120 && dist > 0) {
            const factor = (120 - dist) / 120;
            px += (dx / dist) * factor * 40;
            py += (dy / dist) * factor * 40;
          }

          const dotSize = Math.max(0.5, 3.5 * norm);
          const alpha = Math.min(1, Math.max(0.01, norm * 0.8));

          if (alpha > 0.02 && r > 0) {
            let coreColor = `rgba(0, 180, 216, ${alpha})`;
            let glowColor = `rgba(0, 255, 136, ${alpha * 0.2})`;
            if (ringIndex % 3 === 0) {
              coreColor = `rgba(138, 43, 226, ${alpha})`;
              glowColor = `rgba(138, 43, 226, ${alpha * 0.2})`;
            }

            ctx.beginPath();
            ctx.arc(px, py, dotSize * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = glowColor;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(px, py, dotSize, 0, Math.PI * 2);
            ctx.fillStyle = coreColor;
            ctx.fill();
          }
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary z-10 w-full h-full" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,var(--color-primary)_95%)] z-10" />
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-70 mix-blend-screen" />
    </div>
  );
}

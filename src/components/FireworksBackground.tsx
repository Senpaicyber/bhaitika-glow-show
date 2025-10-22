import { useEffect, useRef } from "react";

interface Firework {
  x: number;
  y: number;
  particles: Particle[];
  hue: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  hue: number;
}

export const FireworksBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fireworks: Firework[] = [];
    const particleCount = 50;
    
    // Golden and orange hues for Bhaitika theme
    const festivalHues = [38, 28, 45, 35];

    const createFirework = () => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * (canvas.height * 0.5);
      const hue = festivalHues[Math.floor(Math.random() * festivalHues.length)];
      
      const particles: Particle[] = [];
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 2 + Math.random() * 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          alpha: 1,
          hue,
        });
      }

      fireworks.push({ x, y, particles, hue });
    };

    const updateFireworks = () => {
      fireworks.forEach((firework, fIndex) => {
        firework.particles.forEach((particle, pIndex) => {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.vy += 0.05; // gravity
          particle.alpha -= 0.01;

          if (particle.alpha <= 0) {
            firework.particles.splice(pIndex, 1);
          }
        });

        if (firework.particles.length === 0) {
          fireworks.splice(fIndex, 1);
        }
      });
    };

    const drawFireworks = () => {
      ctx.fillStyle = "rgba(26, 15, 61, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      fireworks.forEach((firework) => {
        firework.particles.forEach((particle) => {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${particle.hue}, 100%, 60%, ${particle.alpha})`;
          ctx.fill();
          
          // Add glow effect
          ctx.shadowBlur = 10;
          ctx.shadowColor = `hsla(${particle.hue}, 100%, 60%, ${particle.alpha})`;
        });
      });
    };

    const animate = () => {
      updateFireworks();
      drawFireworks();
      requestAnimationFrame(animate);
    };

    const fireworkInterval = setInterval(() => {
      createFirework();
    }, 1500);

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(fireworkInterval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{
        background: "linear-gradient(180deg, hsl(250, 60%, 8%) 0%, hsl(280, 50%, 20%) 100%)",
      }}
    />
  );
};

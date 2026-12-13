import React, { useRef, useEffect } from 'react';

const BubbleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[];
    let animationFrameId: number;
    let width: number;
    let height: number;

    const setCanvasSize = () => {
        const dpr = window.devicePixelRatio || 1;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.scale(dpr, dpr);
    };

    class Particle {
      x: number;
      y: number;
      speed: number;
      angle: number;
      size: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.speed = Math.random() * 0.5 + 0.2;
        this.angle = 0;
        this.size = 1.5; // Set a uniform size for all particles
        this.color = `rgba(4, 166, 231, ${Math.random() * 0.5 + 0.1})`;
      }
      
      update(time: number) {
        // Simple flow field using sine waves for a gentle current effect
        const angleX = Math.sin(this.y / 70 + time) * 0.5 + Math.cos(this.x / 100) * 0.2;
        const angleY = Math.cos(this.x / 70 + time) * 0.5 + Math.sin(this.y / 100) * 0.2;
        this.angle = Math.atan2(angleY, angleX);

        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;

        // Wrap particles around the screen
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = Math.floor((width * height) / 10000);
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = (timestamp: number) => {
        if (!ctx) return;
        const time = timestamp * 0.0003;

        // Use a semi-transparent fill to create fading trails
        ctx.fillStyle = 'rgba(15, 23, 42, 0.05)';
        ctx.fillRect(0, 0, width, height);
        
        particles.forEach(p => {
            p.update(time);
            p.draw();
        });

        animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      cancelAnimationFrame(animationFrameId);
      setCanvasSize();
      init();
      animationFrameId = requestAnimationFrame(animate);
    };

    setCanvasSize();
    init();
    animationFrameId = requestAnimationFrame(animate);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default BubbleBackground;

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1920&h=1080&fit=crop',
    line1: 'Innovative Tech Solutions',
    line2: 'for a Digital World',
    description:
      'We build scalable, secure Network to user-centric web & mobile applications that drive growth and deliver exceptional user experiences.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?q=80&w=1920&h=1080&fit=crop',
    line1: 'Robust Network &',
    line2: 'Cloud Architecture',
    description:
      'Designing and implementing resilient network infrastructures, domain systems, and 24/7 high-availability hosting for modern businesses.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&h=1080&fit=crop',
    line1: 'Web, Mobile &',
    line2: 'Digital Growth',
    description:
      'From high-performance web and mobile apps to SEO, video production, and social media marketing that accelerate your brand.',
  },
];

const Hero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = heroRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    interface DotParticle {
      x: number;
      y: number;
      speed: number;
      size: number;
      color: string;
    }

    let particles: DotParticle[] = [];

    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      particles = [];
      const numberOfParticles = Math.floor((width * height) / 10000);
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          speed: Math.random() * 0.5 + 0.2,
          size: 1.5,
          color: `rgba(4, 166, 231, ${Math.random() * 0.55 + 0.15})`,
        });
      }
    };

    const animate = (timestamp: number) => {
      const time = timestamp * 0.0003;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

      for (const p of particles) {
        const angleX = Math.sin(p.y / 70 + time) * 0.5 + Math.cos(p.x / 100) * 0.2;
        const angleY = Math.cos(p.x / 70 + time) * 0.5 + Math.sin(p.y / 100) * 0.2;
        const angle = Math.atan2(angleY, angleX);

        p.x += Math.cos(angle) * p.speed;
        p.y += Math.sin(angle) * p.speed;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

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

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.12,
          ease: 'expo.out',
          overwrite: 'auto',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [activeSlide]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-fade', {
        y: 20,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        delay: 0.3,
      });

      if (visualRef.current && heroRef.current) {
        gsap.to(visualRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const current = HERO_SLIDES[activeSlide];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (visualRef.current) {
      gsap.to(visualRef.current, {
        x: nx * -16,
        y: ny * -12,
        duration: 0.8,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#060A12] text-white overflow-hidden pt-28 md:pt-36"
    >
      {/* Seamless Full-Scene Background (No Box Borders) */}
      <div
        ref={visualRef}
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[68%] will-change-transform"
      >
        <div className="absolute inset-0 opacity-50">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.line1}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                idx === activeSlide ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
        {/* Multi-directional vignette so image melts seamlessly into #060A12 */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060A12] via-[#060A12]/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060A12] via-transparent to-[#060A12]/80" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#060A12]/70 via-transparent to-transparent" />
      </div>

      {/* Original Moving Dot Particle Field */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      />

      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 flex-grow flex items-center relative z-10">
        <div className="max-w-3xl py-8">
          <h1
            className="font-normal tracking-[-0.04em] leading-[1.08] text-white"
            style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.5rem)' }}
          >
            <span className="block overflow-hidden pb-2 -mb-2">
              <span className="hero-line block">{current.line1}</span>
            </span>
            <span className="block overflow-hidden pb-2 -mb-2">
              <span className="hero-line block">{current.line2}</span>
            </span>
          </h1>

          <p className="hero-fade mt-6 max-w-xl text-base md:text-lg text-white/75 leading-relaxed">
            {current.description}
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 h-[46px] px-7 rounded-xl bg-[#04A6E7] text-white text-sm font-medium hover:bg-sky-500 transition-colors duration-200"
            >
              <span>Get in Touch</span>
              <span>↗</span>
            </a>

            <a
              href="#portfolio"
              className="text-sm font-medium text-white/80 hover:text-[#04A6E7] underline underline-offset-8 decoration-white/25 hover:decoration-[#04A6E7] transition-colors"
            >
              See our recent work
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Strip */}
      <div className="hero-fade w-full max-w-[1440px] mx-auto px-6 md:px-12 pb-8">
        <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-[2px] transition-all duration-500 ${
                  idx === activeSlide ? 'w-12 bg-[#04A6E7]' : 'w-6 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          <a
            href="#services"
            className="text-xs uppercase tracking-[0.18em] text-white/55 hover:text-[#04A6E7] transition-colors"
          >
            Scroll ↓
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

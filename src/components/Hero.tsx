import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import MagneticButton from './MagneticButton';

interface HeroProps {
  onViewProjects: () => void;
  onContactMe: () => void;
}

export default function Hero({ onViewProjects, onContactMe }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  
  // Parallax offsets
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // 1. Particle Canvas Setup
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
      color: string;
      depth: number; // decide parallax displacement
    }> = [];

    // Create particles
    const particleCount = 65;
    const colors = ['#7C5CFC', '#00D1FF', '#ffffff'];
    for (let i = 0; i < particleCount; i++) {
      const size = Math.random() * 2.5 + 0.5;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.6 + 0.15,
        color: colors[Math.floor(Math.random() * colors.length)],
        // Larger/closer particles experience more visual displacement
        depth: size * 16 + Math.random() * 12,
      });
    }

    // Handle Resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse position with smooth GSAP animations
    const mouse = {
      x: width / 2,
      y: height / 2
    };

    const handleMouseMoveGlobal = (e: MouseEvent) => {
      gsap.to(mouse, {
        x: e.clientX,
        y: e.clientY,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };
    window.addEventListener('mousemove', handleMouseMoveGlobal);

    // Render loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render & update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        // Let them drift
        p.x += p.speedX;
        p.y += p.speedY;

        // Loop constraints
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Compute 3D parallax offsets relative to the viewport center using GSAP-animated mouse values
        const parallaxOffsetX = ((mouse.x - width / 2) / (width / 2)) * p.depth;
        const parallaxOffsetY = ((mouse.y - height / 2) / (height / 2)) * p.depth;

        const renderX = p.x + parallaxOffsetX;
        const renderY = p.y + parallaxOffsetY;

        // Subtle mouse pull attraction logic
        const dx = mouse.x - renderX;
        const dy = mouse.y - renderY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 250) {
          p.x += dx * 0.0008;
          p.y += dy * 0.0008;
        }

        ctx.beginPath();
        ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMoveGlobal);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // 2. Parallax mouse tracking for DOM backing blobs
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 35;
      const y = (e.clientY / innerHeight - 0.5) * 35;
      setParallax({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Split word into characters helper
  const renderSplitText = (text: string, baseDelay: number) => {
    return text.split('').map((char, index) => {
      if (char === ' ') {
        return <span key={index} className="inline-block">&nbsp;</span>;
      }
      return (
        <span
          key={index}
          className="inline-block animate-split-char"
          style={{
            animationDelay: `${baseDelay + index * 0.04}s`,
            animationFillMode: 'both',
          }}
        >
          {char}
        </span>
      );
    });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full h-screen bg-[#080808] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 1. Animated Mesh Gradient Backing */}
      <div 
        id="hero-mesh-bg"
        className="absolute inset-0 z-0 opacity-45 pointer-events-none"
      >
        {/* Top-Left Mesh Gradient Blob with dedicated interactive mouse parallax */}
        <div 
          className="absolute -top-10 -left-10 w-[600px] h-[600px] bg-gradient-to-br from-[#7C5CFC]/30 to-transparent rounded-full blur-[120px] animate-mesh-blob-1"
          style={{
            transform: `translate3d(${parallax.x * -0.7}px, ${parallax.y * -0.7}px, 0)`,
            transition: 'transform 0.15s ease-out',
          }}
        />
        {/* Bottom-Right Mesh Gradient Blob with dedicated mouse parallax */}
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-tl from-[#00D1FF]/25 to-transparent rounded-full blur-[120px] animate-mesh-blob-2"
          style={{
            transform: `translate3d(${parallax.x * -0.3}px, ${parallax.y * -0.3}px, 0)`,
            transition: 'transform 0.15s ease-out',
          }}
        />
        {/* Central Ambient Mesh Blob with soft parallax */}
        <div 
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-[#7C5CFC]/10 rounded-full blur-[150px] animate-mesh-blob-3"
          style={{
            transform: `translate3d(${parallax.x * -0.15}px, ${parallax.y * -0.15}px, 0) translate(-50%, -50%)`,
            transition: 'transform 0.2s ease-out',
          }}
        />
      </div>

      {/* 2. Interactive Floating Particle Field */}
      <canvas
        id="hero-particles"
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* 3. Authentic Organic Noise Overlay */}
      <div 
        id="hero-noise-overlay"
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.03] bg-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* 4. Hero Content container */}
      <div
        id="hero-content"
        className="relative z-20 flex flex-col px-6 md:px-16 w-full max-w-7xl select-none"
        style={{
          transform: `translate3d(${parallax.x * 0.15}px, ${parallax.y * 0.15}px, 0)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* Editorial Subhead */}
        <div 
          id="hero-intro-pill"
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-md opacity-0 animate-fade-in self-start"
          style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00D1FF] animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-[#9A9A9A] uppercase">
            Available for Select Commissions
          </span>
        </div>

        {/* Cinematic Headline in Bold Typography style */}
        <div id="hero-headline-block" className="flex flex-col mb-4">
          <h1 className="text-6xl sm:text-8xl md:text-9xl xl:text-[135px] leading-[0.85] font-black tracking-tighter flex flex-wrap items-center text-white uppercase">
            <span className="block overflow-hidden py-1 mr-6 md:mr-8">
              {renderSplitText('CREATING', 0.6)}
            </span>
            <span className="text-[11px] md:text-[13px] font-mono font-normal tracking-[0.4em] text-[#9A9A9A] uppercase vertical-text mt-4 hidden sm:inline-block">
              Award Winning Portfolio
            </span>
          </h1>
          
          <h1 className="text-6xl sm:text-8xl md:text-9xl xl:text-[135px] leading-[0.85] font-black tracking-tighter flex items-center justify-end text-white uppercase mt-2 md:mt-0">
            <span className="hidden md:inline-block mr-8 md:mr-12 w-24 md:w-32 h-[3px] bg-gradient-to-r from-[#7C5CFC] to-[#00D1FF] self-center rounded-full opacity-80" />
            <span className="block overflow-hidden py-1 bg-clip-text text-transparent bg-gradient-to-r from-white via-white/95 to-white/60">
              {renderSplitText('DIGITAL', 0.8)}
            </span>
          </h1>
          
          <h1 className="text-6xl sm:text-8xl md:text-9xl xl:text-[135px] leading-[0.85] font-black tracking-tighter italic opacity-90 text-left uppercase text-stroke mt-2 md:mt-0">
            <span className="block overflow-hidden py-1">
              {renderSplitText('EXPERIENCES', 1.0)}
            </span>
          </h1>
        </div>

        {/* Description & CTAs / Side Stats panel */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mt-12 gap-8 w-full">
          {/* Subtitle description & buttons */}
          <div
            id="hero-left-column"
            className="max-w-md text-left opacity-0 animate-slide-up"
            style={{ animationDelay: '1.8s', animationFillMode: 'forwards' }}
          >
            <p className="text-[#9A9A9A] text-xs sm:text-sm leading-relaxed mb-6 uppercase tracking-wider">
              Creative Front-End Developer specializing in{' '}
              <span className="text-white font-semibold">GSAP</span>,{' '}
              <span className="text-white font-semibold">Three.js</span>, and{' '}
              <span className="text-white font-semibold">refined UI motion direction</span>.
            </p>
            <div className="flex gap-4 items-center">
              <MagneticButton
                id="hero-btn-projects"
                onClick={onViewProjects}
                className="px-8 py-3.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform"
                data-cursor="open"
              >
                View Projects
              </MagneticButton>
              <button
                onClick={onContactMe}
                className="p-3.5 border border-white/20 rounded-full hover:bg-white/5 transition-colors cursor-none shrink-0"
                data-cursor="open"
                aria-label="Contact Me"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Side Statistics */}
          <div
            id="hero-right-column"
            className="flex space-x-12 mb-2 self-start md:self-auto opacity-0 animate-slide-up"
            style={{ animationDelay: '2.0s', animationFillMode: 'forwards' }}
          >
            <div className="text-right">
              <div className="text-3xl font-light text-[#00D1FF] font-sans">48+</div>
              <div className="text-[10px] uppercase tracking-widest text-[#9A9A9A] font-mono mt-1">Awwwards Sites</div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-light text-[#7C5CFC] font-sans">120+</div>
              <div className="text-[10px] uppercase tracking-widest text-[#9A9A9A] font-mono mt-1">Projects Delivered</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Marquee Bar */}
      <div className="absolute bottom-12 left-0 w-full overflow-hidden whitespace-nowrap opacity-20 py-4 border-y border-white/5 pointer-events-none hidden lg:block">
        <div className="text-xs uppercase tracking-[0.8em] font-light flex gap-20 items-center justify-center">
          <span>INTERACTIVE DESIGN</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span>FRONTEND ARCHITECTURE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span>MOTION DIRECTION</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span>THREE.JS EXPERTISE</span>
        </div>
      </div>

      {/* UI Ornamentation: Vertical Scroll Indicator */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col items-center space-y-4 pointer-events-none hidden xl:flex z-20">
        <span className="text-[9px] font-bold tracking-[0.3em] uppercase vertical-text text-[#9A9A9A]">SCROLL</span>
        <div className="w-[1px] h-32 bg-white/10 relative">
          <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[#7C5CFC] to-[#00D1FF]" />
        </div>
        <span className="text-[10px] font-bold text-white font-mono">01</span>
      </div>

      {/* Loading Context (Bottom Left) */}
      <div className="absolute bottom-8 left-12 flex items-baseline space-x-2 pointer-events-none hidden md:flex z-20">
        <div className="text-4xl font-light tabular-nums font-mono">100</div>
        <div className="text-xs text-[#9A9A9A] font-mono">%</div>
        <div className="ml-4 text-[9px] uppercase tracking-widest text-[#7C5CFC] opacity-60 font-mono">System Ready</div>
      </div>

      {/* Ambient bottom grid gradient glow */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#080808] to-transparent z-10 pointer-events-none" />
    </section>
  );
}

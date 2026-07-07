import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// Custom Counter Animator Hook
function useCounter(target: number, duration: number = 1500, trigger: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration, trigger]);

  return count;
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // Parallax offsets for Portrait Image
  const [imgParallax, setImgParallax] = useState({ x: 0, y: 0 });
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    // 1. Viewport observer for counters and GSAP animation triggers
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.15 } // lowered for faster, snappier triggers when landing on section
    );

    const currentRef = sectionRef.current;
    if (currentRef) observer.observe(currentRef);

    // 2. Parallax mouse listener on image hover
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageContainerRef.current) return;
      const rect = imageContainerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Displacement factor
      const dx = (e.clientX - centerX) * 0.05;
      const dy = (e.clientY - centerY) * 0.05;

      setImgParallax({ x: dx, y: dy });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // GSAP scroll entrance animation when section is in view
  useEffect(() => {
    if (!isInView) return;

    if (imageContainerRef.current) {
      gsap.fromTo(
        imageContainerRef.current,
        { opacity: 0, y: 45, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 1.2, 
          ease: 'power3.out',
          overwrite: 'auto'
        }
      );
    }

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.15,
          overwrite: 'auto'
        }
      );
    }
  }, [isInView]);

  // Set up counters
  const yearsVal = useCounter(4, 1500, isInView);
  const projectsVal = useCounter(120, 1500, isInView);
  const clientsVal = useCounter(30, 1500, isInView);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen bg-[#080808] py-24 md:py-32 flex items-center overflow-hidden border-b border-white/5"
    >
      {/* Structural guidelines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full relative z-10">
        
        {/* Left Side: Portrait Image (5 columns) */}
        <div className="lg:col-span-5 flex justify-center">
          <div
            ref={imageContainerRef}
            className="relative w-full max-w-[380px] aspect-[4/5] rounded-3xl overflow-hidden group bg-neutral-900 border border-white/10 shadow-2xl opacity-0"
            data-cursor="open"
          >
            {/* Elegant glass edge effect */}
            <div className="absolute inset-0 border border-white/10 rounded-3xl z-15 pointer-events-none" />

            {/* Parallax Image */}
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
              alt="Creative Developer Portrait"
              className="w-full h-full object-cover select-none filter brightness-90 contrast-105 transition-transform duration-200 ease-out"
              style={{
                transform: `scale(1.08) translate3d(${imgParallax.x}px, ${imgParallax.y}px, 0)`,
              }}
              loading="lazy"
            />

            {/* Accent Glowing Backing */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />

            {/* Absolute Decorative Floating Monogram Label */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center justify-between z-20">
              <div>
                <h4 className="text-xs font-mono text-white font-bold uppercase">Manpreet S.</h4>
                <span className="text-[9px] font-mono text-[#9A9A9A] tracking-wider uppercase">Creative Lead Developer</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7C5CFC] to-[#00D1FF] flex items-center justify-center text-xs font-bold text-white">
                ★
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Editorial Narrative & Counters (7 columns) */}
        <div 
          ref={contentRef}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <span className="text-xs font-mono text-[#7C5CFC] tracking-widest uppercase mb-4 block opacity-0">
            01 / Introduction
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-[0.95] mb-8 opacity-0">
            Crafting memorable <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white/80 to-[#9A9A9A]">
              digital experiences.
            </span>
          </h2>

          <div className="flex flex-col gap-6 text-sm sm:text-base text-[#9A9A9A] leading-relaxed mb-12 opacity-0">
            <p>
              I am a specialized creative front-end architect dedicated to transforming static concepts into tactile, performance-focused digital installations. Operating at the sweet spot of visual art and advanced mathematical animation pipelines, I construct interfaces that respond, adapt, and speak to users.
            </p>
            <p>
              My toolkit bridges high-end styling paradigms with hardware-accelerated rendering algorithms. Every fluid motion trigger, physics-bound spring, and pixel-shader wave is fine-tuned to deliver an emotional connection that resonates across any display ratio.
            </p>
          </div>

          {/* Animated Statistics Board */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/5 opacity-0">
            
            {/* Experience Counter */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Professional Craft
              </span>
              <div className="flex items-baseline">
                <span className="text-4xl md:text-5xl font-black text-white tracking-tight">
                  {yearsVal}
                </span>
                <span className="text-2xl font-black text-[#7C5CFC] ml-1">+</span>
              </div>
              <span className="text-xs text-[#9A9A9A] font-mono">Years Experience</span>
            </div>

            {/* Projects Counter */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Delivered Solutions
              </span>
              <div className="flex items-baseline">
                <span className="text-4xl md:text-5xl font-black text-white tracking-tight">
                  {projectsVal}
                </span>
                <span className="text-2xl font-black text-[#00D1FF] ml-1">+</span>
              </div>
              <span className="text-xs text-[#9A9A9A] font-mono">Completed Projects</span>
            </div>

            {/* Happy Clients */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Global Partnerships
              </span>
              <div className="flex items-baseline">
                <span className="text-4xl md:text-5xl font-black text-white tracking-tight">
                  {clientsVal}
                </span>
                <span className="text-2xl font-black text-white ml-1">+</span>
              </div>
              <span className="text-xs text-[#9A9A9A] font-mono">Happy Clients</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROCESS_STEPS } from '../data';
import GSAPReveal from './GSAPReveal';

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(-1);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    // Viewport Intersection Observer for triggering pipeline activation
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        } else {
          // Reset progress when scrolling out of view, allowing it to replay beautifully
          setIsInView(false);
          setScrollPercent(0);
          setActiveStepIdx(-1);
        }
      },
      { threshold: 0.15 } // Lower threshold for fast, responsive activation
    );

    const currentRef = containerRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  // Animate the pipeline progress line and trigger step highlights sequentially via GSAP
  useEffect(() => {
    if (!isInView) return;

    const progressObj = { value: 0 };

    const tween = gsap.to(progressObj, {
      value: 100,
      duration: 3,
      ease: 'power1.inOut',
      onUpdate: () => {
        const pct = Math.round(progressObj.value);
        setScrollPercent(pct);

        // Map scroll percentage to step active indexes
        if (pct >= 95) {
          setActiveStepIdx(3);
        } else if (pct >= 65) {
          setActiveStepIdx(2);
        } else if (pct >= 35) {
          setActiveStepIdx(1);
        } else if (pct >= 10) {
          setActiveStepIdx(0);
        } else {
          setActiveStepIdx(-1);
        }
      }
    });

    return () => {
      tween.kill();
    };
  }, [isInView]);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="relative min-h-screen bg-[#080808] py-24 md:py-32 flex flex-col items-center overflow-hidden border-b border-white/5"
    >
      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      {/* Header Container */}
      <GSAPReveal>
        <div className="max-w-4xl mx-auto px-6 w-full text-center mb-20 z-10">
          <span className="text-xs font-mono text-[#7C5CFC] tracking-widest uppercase mb-3 block animate-pulse">
            Creative Pipeline
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-6">
            DEVELOPMENT PROCESS
          </h2>
          <p className="text-xs md:text-sm text-[#9A9A9A] max-w-md mx-auto leading-relaxed font-mono">
            [ Formulating conceptual architecture into high-performance kinetic reality. ]
          </p>
        </div>
      </GSAPReveal>

      {/* Main Timeline Visual Field */}
      <div className="max-w-5xl mx-auto px-6 w-full relative">
        
        {/* 1. Static Backing Line (Center track) */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] bg-white/5 -translate-x-1/2" />

        {/* 2. Scroll-Filled Progress Line */}
        <div
          className="absolute left-6 md:left-1/2 top-4 w-[2px] bg-gradient-to-b from-[#7C5CFC] to-[#00D1FF] -translate-x-1/2 transition-all duration-150 ease-out z-10"
          style={{ height: `${scrollPercent}%` }}
        />

        {/* Timeline Step Blocks */}
        <div className="flex flex-col gap-16 md:gap-24 relative z-20">
          {PROCESS_STEPS.map((step, idx) => {
            const isLeft = idx % 2 === 0;
            const isActive = idx <= activeStepIdx;

            return (
              <div
                key={step.id}
                className="timeline-step-item grid grid-cols-1 md:grid-cols-12 items-center relative"
              >
                
                {/* Visual Step Bullet Indicator (Center) */}
                <div className="absolute left-6 md:left-1/2 top-0 md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-20">
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-500 bg-[#080808] ${
                      isActive
                        ? 'border-[#00D1FF] shadow-[0_0_15px_rgba(0,209,255,0.4)] scale-110'
                        : 'border-white/10 scale-90'
                    }`}
                  >
                    {/* Inner glowing dot */}
                    <div
                      className={`w-2 h-2 rounded-full transition-transform duration-500 ${
                        isActive ? 'bg-[#7C5CFC] scale-100' : 'bg-white/20 scale-50'
                      }`}
                    />
                  </div>
                </div>

                {/* Left Side Panel (Hidden on mobile or mapped to description) */}
                <div
                  className={`md:col-span-5 flex flex-col ${
                    isLeft ? 'md:items-end md:text-right' : 'md:order-last'
                  } pl-16 md:pl-0 transition-all duration-700 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  <span className="text-sm font-mono text-[#7C5CFC] font-bold block mb-1">
                    Step {step.number}
                  </span>
                  <h3 className="text-xl md:text-2xl font-black uppercase text-white tracking-tight mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#9A9A9A] leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                </div>

                {/* Spacer Column (2 grids in center) */}
                <div className="hidden md:block md:col-span-2" />

                {/* Right Side Panel (Fills detailed process description) */}
                <div
                  className={`md:col-span-5 pl-16 md:pl-0 transition-all duration-700 ${
                    isLeft ? 'md:order-first' : ''
                  } ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: '0.1s' }}
                >
                  <div className="p-6 bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl relative overflow-hidden group">
                    {/* Glass gradient border effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#7C5CFC]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <p className="text-xs text-[#9A9A9A] leading-relaxed relative z-10 font-sans">
                      {step.details}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

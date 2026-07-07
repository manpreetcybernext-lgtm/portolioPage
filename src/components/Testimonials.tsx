import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TESTIMONIALS } from '../data';
import { Star } from 'lucide-react';
import GSAPReveal from './GSAPReveal';

interface TestimonialCardProps {
  testimonial: typeof TESTIMONIALS[number];
  idx: number;
  reveal: boolean;
  key?: string | number;
}

function TestimonialCard({ testimonial, idx, reveal }: TestimonialCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    // Direct cursor glow percentage values
    const glowX = (x / width) * 100;
    const glowY = (y / height) * 100;
    setGlow({ x: glowX, y: glowY });

    // Calculate elegant tilt values (max 10 degrees)
    const tiltX = ((y / height) - 0.5) * -10;
    const tiltY = ((x / width) - 0.5) * 10;

    gsap.to(card, {
      rotateX: tiltX,
      rotateY: tiltY,
      transformPerspective: 1000,
      scale: 1.02,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    // Translate inner elements subtly to enhance 3D layers feel
    if (contentRef.current) {
      gsap.to(contentRef.current, {
        x: ((x / width) - 0.5) * 8,
        y: ((y / height) - 0.5) * 8,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (profileRef.current) {
      gsap.to(profileRef.current, {
        x: ((x / width) - 0.5) * 4,
        y: ((y / height) - 0.5) * 4,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  };

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (card) {
      gsap.to(card, {
        borderColor: 'rgba(255, 255, 255, 0.16)',
        duration: 0.3
      });
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      borderColor: 'rgba(255, 255, 255, 0.05)',
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    if (contentRef.current) {
      gsap.to(contentRef.current, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (profileRef.current) {
      gsap.to(profileRef.current, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  };

  useEffect(() => {
    return () => {
      if (cardRef.current) gsap.killTweensOf(cardRef.current);
      if (contentRef.current) gsap.killTweensOf(contentRef.current);
      if (profileRef.current) gsap.killTweensOf(profileRef.current);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`p-8 rounded-3xl bg-[#111111]/40 backdrop-blur-md border border-white/5 cursor-none flex flex-col justify-between group h-full relative overflow-hidden transition-all duration-700 ${
        reveal ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)',
        transitionDelay: `${idx * 0.12}s`,
        transformStyle: 'preserve-3d',
      }}
      data-cursor="open"
    >
      {/* Dynamic Cursor Glow Underlayer */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(124, 92, 252, 0.07), transparent 80%)`
        }}
      />

      {/* Content wrapper with translateZ */}
      <div 
        ref={contentRef}
        className="flex flex-col gap-6 relative z-10"
        style={{ transform: 'translateZ(20px)' }}
      >
        {/* Visual Stars */}
        <div className="flex gap-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-[#00D1FF] stroke-[#00D1FF]"
            />
          ))}
        </div>

        <p className="text-sm text-[#9A9A9A] leading-relaxed italic group-hover:text-white/90 transition-colors duration-300">
          “ {testimonial.content} ”
        </p>
      </div>

      {/* Client Profile details (Avatar and business text) */}
      <div 
        ref={profileRef}
        className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5 relative z-10"
        style={{ transform: 'translateZ(15px)' }}
      >
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover border border-white/10 shrink-0 group-hover:border-white/30 transition-all duration-300"
          loading="lazy"
        />
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            {testimonial.name}
          </h4>
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mt-0.5 block">
            {testimonial.company}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reveal, setReveal] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReveal(true);
        }
      },
      { threshold: 0.15 }
    );

    const currentRef = containerRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="relative min-h-screen bg-[#080808] py-24 md:py-32 flex flex-col justify-center overflow-hidden border-b border-white/5"
    >
      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      {/* Header Block */}
      <GSAPReveal>
        <div className="max-w-7xl mx-auto px-12 w-full mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
          <div>
            <span className="text-xs font-mono text-[#7C5CFC] tracking-widest uppercase mb-3 block animate-pulse">
              Kind Words
            </span>
            <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
              CLIENT FEEDBACK
            </h2>
          </div>
          <p className="text-xs md:text-sm text-[#9A9A9A] max-w-sm leading-relaxed font-mono mb-2">
            [ Statements of verified collaborations, detailing architectural precision, performance optimization, and creative alignment. ]
          </p>
        </div>
      </GSAPReveal>

      {/* Testimonials Grid Container */}
      <div className="max-w-7xl mx-auto px-12 w-full z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <TestimonialCard
              key={t.id}
              testimonial={t}
              idx={idx}
              reveal={reveal}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

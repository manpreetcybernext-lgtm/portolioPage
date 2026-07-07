import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { SKILLS } from '../data';
import { Skill } from '../types';
import GSAPReveal from './GSAPReveal';
import {
  Code,
  Cpu,
  Sparkles,
  Layers,
  Paintbrush,
  Monitor,
  Activity,
  ExternalLink,
  Globe,
  Terminal,
  Zap,
} from 'lucide-react';

// Map icon names to Lucide elements
const iconMap: Record<string, React.ComponentType<any>> = {
  ReactIcon: Layers,
  CodeIcon: Code,
  CpuIcon: Cpu,
  SparklesIcon: Sparkles,
  LayersIcon: Layers,
  PaintbrushIcon: Paintbrush,
  MonitorIcon: Monitor,
  ActivityIcon: Activity,
  ExternalLinkIcon: ExternalLink,
  GlobeIcon: Globe,
  TerminalIcon: Terminal,
  ZapIcon: Zap,
};

interface SkillCardProps {
  skill: Skill;
  key?: string;
}

// Sub-component for individual Interactive Skill Card with GSAP 3D Tilt and Cursor Glow
function SkillCard({ skill }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const iconWrapperRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const IconComponent = iconMap[skill.iconName] || Code;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    // Calculate percentage coords for glow
    const glowX = (x / width) * 100;
    const glowY = (y / height) * 100;
    setGlow({ x: glowX, y: glowY });

    // Calculate tilt angles (max 14 degrees)
    const tiltX = ((y / height) - 0.5) * -14;
    const tiltY = ((x / width) - 0.5) * 14;

    // Animate the 3D rotation and translate effects via GSAP
    gsap.to(card, {
      rotateX: tiltX,
      rotateY: tiltY,
      transformPerspective: 1000,
      scale: 1.03,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    // Subtly parallax shift inner elements for layers feeling
    if (iconWrapperRef.current) {
      gsap.to(iconWrapperRef.current, {
        x: ((x / width) - 0.5) * 10,
        y: ((y / height) - 0.5) * 10,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (textRef.current) {
      gsap.to(textRef.current, {
        x: ((x / width) - 0.5) * 6,
        y: ((y / height) - 0.5) * 6,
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
        borderColor: 'rgba(255, 255, 255, 0.18)',
        duration: 0.3
      });
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    // Smoothly animate back to normal
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      borderColor: 'rgba(255, 255, 255, 0.05)',
      duration: 0.7,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    if (iconWrapperRef.current) {
      gsap.to(iconWrapperRef.current, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  };

  // Ensure animations clean up nicely
  useEffect(() => {
    return () => {
      if (cardRef.current) {
        gsap.killTweensOf(cardRef.current);
      }
      if (iconWrapperRef.current) {
        gsap.killTweensOf(iconWrapperRef.current);
      }
      if (textRef.current) {
        gsap.killTweensOf(textRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl p-[1px] overflow-hidden bg-white/5 border border-white/5 select-none cursor-none group"
      style={{
        transformStyle: 'preserve-3d',
      }}
      data-cursor="open"
    >
      {/* Dynamic Cursor radial glow overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(120px circle at ${glow.x}% ${glow.y}%, rgba(124, 92, 252, 0.15), transparent 80%)`,
        }}
      />

      {/* Shimmer gradient border on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"
        style={{
          background: `conic-gradient(from 0deg at ${glow.x}% ${glow.y}%, #7C5CFC, #00D1FF, transparent 60%)`,
          mixBlendMode: 'overlay',
        }}
      />

      {/* Glassmorphic Base Container */}
      <div className="relative z-10 bg-[#111111]/90 backdrop-blur-md rounded-2xl p-6 h-full flex items-center gap-4">
        
        {/* Animated Rotating Icon */}
        <div 
          ref={iconWrapperRef}
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-white/10 relative overflow-hidden transition-all duration-500 group-hover:border-white/20"
          style={{
            transform: 'translateZ(30px)',
            background: `radial-gradient(circle at 50% 50%, rgba(25, 25, 25, 0.05), transparent)`
          }}
        >
          {/* Accent backing dot glow */}
          <div 
            className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${skill.color}22, transparent)`
            }}
          />
          <IconComponent
            className="w-5 h-5 transition-transform duration-700 ease-out group-hover:rotate-[360deg]"
            style={{ color: skill.color }}
          />
        </div>

        {/* Text Details */}
        <div ref={textRef} style={{ transform: 'translateZ(20px)' }}>
          <h3 className="text-sm font-bold text-white tracking-wide">{skill.name}</h3>
          <span className="text-[9px] font-mono text-[#9A9A9A] uppercase tracking-wider block mt-0.5">
            {skill.category === 'creative' ? 'Creative Dev' : skill.category === 'frontend' ? 'Core Engineering' : 'Platform Tools'}
          </span>
        </div>

      </div>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'creative' | 'tools'>('all');
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredSkills = SKILLS.filter(
    (skill) => activeTab === 'all' || skill.category === activeTab
  );

  // Stagger animation on cards when activeTab changes
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    // Direct GSAP staggered fade-in and scale-up of grid children
    gsap.fromTo(
      grid.children,
      { opacity: 0, y: 25, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.04,
        ease: 'power2.out',
        overwrite: 'auto'
      }
    );
  }, [activeTab]);

  return (
    <section
      id="skills"
      className="relative min-h-screen bg-[#080808] py-24 md:py-32 flex flex-col justify-center overflow-hidden border-b border-white/5"
    >
      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-12 w-full relative z-10">
        
        {/* Header Block */}
        <GSAPReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <span className="text-xs font-mono text-[#7C5CFC] tracking-widest uppercase mb-3 block">
                Core Stack
              </span>
              <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
                TECHNICAL <br /> ABILITIES
              </h2>
            </div>

            {/* Categories Tab Pill Selectors */}
            <div className="flex flex-wrap gap-1 bg-[#111111] p-1.5 rounded-full border border-white/5 h-fit self-start md:self-end">
              {(['all', 'frontend', 'creative', 'tools'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-widest transition-all duration-300 cursor-none ${
                    activeTab === tab
                      ? 'bg-white text-black font-bold'
                      : 'text-[#9A9A9A] hover:text-white bg-transparent'
                  }`}
                  data-cursor="open"
                  id={`tab-btn-${tab}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </GSAPReveal>

        {/* Grid of Interactive Skill Cards */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {filteredSkills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>

      </div>
    </section>
  );
}

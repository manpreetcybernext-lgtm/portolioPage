import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { Project } from '../types';
import { PROJECTS } from '../data';
import { ArrowUpRight } from 'lucide-react';
import GSAPReveal from './GSAPReveal';

interface ProjectCardProps {
  project: Project;
  idx: number;
  onSelectProject: (project: Project) => void;
  isDragging: boolean;
  key?: string | number;
}

function ProjectCard({ project, idx, onSelectProject, isDragging }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    // Map mouse position relative to card boundaries to tilt angles
    const tiltX = ((y / height) - 0.5) * -10;
    const tiltY = ((x / width) - 0.5) * 10;

    gsap.to(card, {
      rotateX: tiltX,
      rotateY: tiltY,
      transformPerspective: 1200,
      scale: 1.015,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    // Parallax layering
    if (contentRef.current) {
      gsap.to(contentRef.current, {
        x: ((x / width) - 0.5) * 12,
        y: ((y / height) - 0.5) * 12,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (badgeRef.current) {
      gsap.to(badgeRef.current, {
        x: ((x / width) - 0.5) * 18,
        y: ((y / height) - 0.5) * 18,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (imageRef.current) {
      gsap.to(imageRef.current, {
        x: ((x / width) - 0.5) * -8,
        y: ((y / height) - 0.5) * -8,
        scale: 1.07,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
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

    if (badgeRef.current) {
      gsap.to(badgeRef.current, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (imageRef.current) {
      gsap.to(imageRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  };

  useEffect(() => {
    return () => {
      if (cardRef.current) gsap.killTweensOf(cardRef.current);
      if (imageRef.current) gsap.killTweensOf(imageRef.current);
      if (contentRef.current) gsap.killTweensOf(contentRef.current);
      if (badgeRef.current) gsap.killTweensOf(badgeRef.current);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        if (!isDragging) {
          onSelectProject(project);
        }
      }}
      className="min-w-[85vw] sm:min-w-[50vw] lg:min-w-[32vw] h-[65vh] md:h-[550px] relative rounded-3xl overflow-hidden bg-[#171717] border border-white/5 flex-shrink-0 group scroll-snap-align"
      style={{ 
        scrollSnapAlign: 'start',
        transformStyle: 'preserve-3d',
      }}
      data-cursor="view"
    >
      {/* Project Image */}
      <img
        ref={imageRef}
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover filter brightness-75 select-none pointer-events-none"
        loading="lazy"
      />

      {/* Dark Reveal Mask Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none" />

      {/* Corner Arrow Indicator */}
      <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
        <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
      </div>

      {/* Numeric Badge */}
      <div 
        ref={badgeRef}
        className="absolute top-6 left-6 text-xs font-mono text-[#9A9A9A] tracking-wider pointer-events-none"
        style={{ transform: 'translateZ(15px)' }}
      >
        [ 0{idx + 1} ]
      </div>

      {/* Content Text Block (Title, subtitle, skills used) */}
      <div 
        ref={contentRef}
        className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end pointer-events-none z-10"
        style={{ transform: 'translateZ(30px)' }}
      >
        <span className="text-[10px] font-mono text-[#00D1FF] tracking-widest uppercase mb-1 block">
          {project.subtitle}
        </span>
        <h3 className="text-3xl font-black text-white tracking-tight uppercase mb-4">
          {project.title}
        </h3>
        
        <p className="text-xs text-[#9A9A9A] line-clamp-2 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Technologies strip */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[9px] font-mono text-white"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

interface HorizontalProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function HorizontalProjects({ onSelectProject }: HorizontalProjectsProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  
  // Drag states
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll progression to update progress bar
  const updateProgress = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    if (maxScroll <= 0) return;
    const progress = (slider.scrollLeft / maxScroll) * 100;
    setScrollProgress(progress);
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.addEventListener('scroll', updateProgress);
    window.addEventListener('resize', updateProgress);

    // Initial progress computation
    updateProgress();

    return () => {
      if (slider) slider.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Mouse Drag Events
  const handleMouseDown = (e: React.MouseEvent) => {
    const slider = sliderRef.current;
    if (!slider) return;

    setIsDragging(true);
    setStartX(e.pageX - slider.offsetLeft);
    setScrollLeft(slider.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();

    const slider = sliderRef.current;
    if (!slider) return;

    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; // speed multiplier
    slider.scrollLeft = scrollLeft - walk;
    updateProgress();
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-[#080808] py-24 flex flex-col justify-center overflow-hidden border-b border-white/5"
    >
      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      {/* Header Container */}
      <GSAPReveal>
        <div className="max-w-7xl mx-auto px-12 w-full mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
          <div>
            <span className="text-xs font-mono text-[#7C5CFC] tracking-widest uppercase mb-3 block">
              Selected Works
            </span>
            <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
              CREATIVE <br /> SHOWCASE
            </h2>
          </div>
          <p className="text-xs md:text-sm text-[#9A9A9A] max-w-sm leading-relaxed mb-2 font-mono">
            [ Drag horizontal or scroll to explore the physical mechanical layout. Click any card to reveal deep case studies and technical solutions. ]
          </p>
        </div>
      </GSAPReveal>

      {/* Draggable Slider Track */}
      <div
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`flex overflow-x-auto gap-8 px-12 md:px-24 pb-12 w-full select-none hide-scrollbar cursor-none ${
          isDragging ? 'active:cursor-grabbing' : ''
        }`}
        style={{
          scrollSnapType: isDragging ? 'none' : 'x mandatory',
          scrollBehavior: isDragging ? 'auto' : 'smooth',
        }}
        data-cursor="drag"
      >
        {PROJECTS.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            idx={idx}
            onSelectProject={onSelectProject}
            isDragging={isDragging}
          />
        ))}
      </div>

      {/* Horizontal Progress Bar Track */}
      <div className="max-w-7xl mx-auto px-12 w-full mt-8 flex items-center justify-between gap-6 z-10">
        <span className="text-[10px] font-mono text-[#9A9A9A]">01 / 0{PROJECTS.length}</span>
        
        {/* Progress bar line */}
        <div className="flex-1 h-[2px] bg-white/10 relative overflow-hidden rounded">
          <div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#7C5CFC] to-[#00D1FF] transition-all duration-100"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <span className="text-[10px] font-mono text-[#9A9A9A]">{Math.round(scrollProgress)}% EXPLORED</span>
      </div>
    </section>
  );
}

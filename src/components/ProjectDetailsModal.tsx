import React, { useEffect, useRef, useState } from 'react';
import { Project } from '../types';
import { X, ArrowRight, Calendar, User, Code, BarChart2 } from 'lucide-react';
import MagneticButton from './MagneticButton';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (project) {
      // Disable background scrolling
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  // Track modal scrolling for parallax image zoom
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    setScrollY(target.scrollTop);
  };

  if (!project) return null;

  return (
    <div
      id="project-details-overlay"
      ref={modalRef}
      onScroll={handleScroll}
      className="fixed inset-0 z-50 bg-[#080808] overflow-y-auto overflow-x-hidden text-white flex flex-col animate-fade-in"
      style={{
        scrollBehavior: 'smooth',
      }}
    >
      {/* 1. Header Navigation Bar */}
      <div 
        id="project-details-header"
        className="fixed top-0 left-0 right-0 z-30 px-6 py-6 flex items-center justify-between bg-gradient-to-b from-[#080808] to-transparent"
      >
        <span className="font-mono text-[10px] tracking-widest text-[#9A9A9A] uppercase">
          Project Case Study
        </span>
        <button
          onClick={onClose}
          className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-white text-white hover:text-black transition-all duration-300 cursor-none"
          data-cursor="open"
          aria-label="Close Case Study"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* 2. Large Parallax Hero Section */}
      <div
        id="project-details-hero"
        className="relative w-full h-[65vh] md:h-[80vh] overflow-hidden flex items-end bg-neutral-900"
      >
        {/* Parallax Hero Image */}
        <img
          ref={heroImageRef}
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover origin-center select-none filter brightness-50"
          style={{
            transform: `scale(${1 + scrollY * 0.0006}) translateY(${scrollY * 0.15}px)`,
            transition: 'transform 0.1s ease-out',
          }}
        />

        {/* Ambient Overlay bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/40 z-10" />

        {/* Hero Meta Info */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pb-12 md:pb-20">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-mono tracking-widest uppercase text-white"
              >
                {tech}
              </span>
            ))}
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] animate-split-char">
            {project.title}
          </h1>
          <p className="text-[#9A9A9A] font-mono text-sm md:text-lg tracking-widest uppercase mt-4">
            {project.subtitle}
          </p>
        </div>
      </div>

      {/* 3. Detailed Case Content Container */}
      <div className="relative z-20 bg-[#080808] w-full pb-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 md:pt-24">
          
          {/* Sticky Sidebar (Role, Timeline, Techs) - Grid spans 4 columns */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit flex flex-col gap-8">
            <div className="bg-[#111111] border border-white/5 rounded-2xl p-8 flex flex-col gap-6">
              
              {/* Role */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#7C5CFC] shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#9A9A9A] uppercase tracking-wider block">
                    Role
                  </span>
                  <span className="text-sm font-semibold text-white mt-1 block">
                    {project.role}
                  </span>
                </div>
              </div>

              {/* Timeline */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#00D1FF] shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#9A9A9A] uppercase tracking-wider block">
                    Timeline
                  </span>
                  <span className="text-sm font-semibold text-white mt-1 block">
                    {project.timeline}
                  </span>
                </div>
              </div>

              {/* Technologies */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0">
                  <Code className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-mono text-[#9A9A9A] uppercase tracking-wider block mb-2">
                    Technologies
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-white/5 rounded-md text-[10px] font-mono text-white/80 hover:bg-white/10 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Launch CTA */}
            <MagneticButton
              className="w-full py-4 bg-gradient-to-r from-[#7C5CFC] to-[#00D1FF] text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              data-cursor="open"
            >
              <span>Launch Live Site</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          {/* Main Case Content - Grid spans 8 columns */}
          <div className="lg:col-span-8 flex flex-col gap-12 md:gap-16">
            
            {/* Overview / Narrative */}
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-mono text-[#7C5CFC] tracking-widest uppercase font-black">
                01 / Overview
              </span>
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight">
                About the Experience
              </h2>
              <p className="text-[#9A9A9A] leading-relaxed text-sm md:text-base">
                {project.fullDescription}
              </p>
            </div>

            {/* Metric Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-y border-white/5 py-8">
              {project.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-[#9A9A9A] uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <span className="text-3xl md:text-5xl font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Challenge */}
              <div className="bg-[#111111] border border-white/5 rounded-2xl p-6 flex flex-col gap-3">
                <span className="text-[10px] font-mono text-[#00D1FF] tracking-widest uppercase font-semibold">
                  The Hurdle
                </span>
                <h3 className="text-lg font-bold uppercase text-white">
                  Technical Challenge
                </h3>
                <p className="text-xs text-[#9A9A9A] leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              {/* Solution */}
              <div className="bg-[#111111] border border-white/5 rounded-2xl p-6 flex flex-col gap-3">
                <span className="text-[10px] font-mono text-[#7C5CFC] tracking-widest uppercase font-semibold">
                  The Craft
                </span>
                <h3 className="text-lg font-bold uppercase text-white">
                  Implemented Solution
                </h3>
                <p className="text-xs text-[#9A9A9A] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Results Block */}
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-mono text-[#7C5CFC] tracking-widest uppercase font-black">
                02 / Results & Impact
              </span>
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight">
                Quantifiable Success
              </h2>
              <p className="text-[#9A9A9A] leading-relaxed text-sm md:text-base">
                {project.results}
              </p>
            </div>

            {/* Photo Gallery / Mockups */}
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-mono text-[#9A9A9A] tracking-widest uppercase">
                Digital Mockups Gallery
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.gallery.map((img, idx) => (
                  <div
                    key={idx}
                    className="group relative h-48 md:h-60 rounded-xl overflow-hidden bg-neutral-900 border border-white/5"
                  >
                    <img
                      src={img}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

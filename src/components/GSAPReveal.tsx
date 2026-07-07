import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface GSAPRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  stagger?: number;
  yOffset?: number;
  triggerHook?: string | number; // e.g. "top 85%"
}

export default function GSAPReveal({
  children,
  delay = 0,
  duration = 0.8,
  stagger = 0.12,
  yOffset = 30,
  triggerHook = 'top 90%',
}: GSAPRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // We target elements inside the wrapper with 'reveal-item' or default to direct children
    const targets = el.querySelectorAll('.reveal-item').length > 0
      ? el.querySelectorAll('.reveal-item')
      : el.children;

    // Set initial animated state to avoid flashing
    gsap.set(targets, { opacity: 0, y: yOffset });

    const scrollTrigger = ScrollTrigger.create({
      trigger: el,
      start: triggerHook,
      onEnter: () => {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: duration,
          stagger: stagger,
          delay: delay,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      },
      onLeaveBack: () => {
        // Softly fade and slide out on scroll back up to allow replayable scrolling narrative storytelling
        gsap.to(targets, {
          opacity: 0,
          y: yOffset,
          duration: 0.5,
          ease: 'power3.in',
          overwrite: 'auto',
        });
      },
    });

    return () => {
      scrollTrigger.kill();
      gsap.killTweensOf(targets);
    };
  }, [delay, duration, stagger, yOffset, triggerHook]);

  return (
    <div ref={containerRef} className="contents">
      {children}
    </div>
  );
}

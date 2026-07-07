import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Keep track of real mouse coordinates
  const mouseRef = useRef({ x: 0, y: 0 });
  // Keep track of lerped ring coordinates
  const ringPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check if device supports hover interactions (i.e., not a touch-only screen)
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsMobile(!mediaQuery.matches);

    if (!mediaQuery.matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    // Dynamic state detection using event delegation
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Find closest interactive element or one with cursor attributes
      const interactiveEl = target.closest('a, button, [role="button"], input, select, textarea, [data-cursor]');
      
      if (interactiveEl) {
        setIsHovered(true);
        
        const customCursor = interactiveEl.getAttribute('data-cursor');
        if (customCursor) {
          setCursorText(customCursor.toUpperCase());
          setIsLocked(true);
        } else {
          setCursorText('');
          setIsLocked(false);
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const interactiveEl = target.closest('a, button, [role="button"], input, select, textarea, [data-cursor]');
      if (interactiveEl) {
        setIsHovered(false);
        setCursorText('');
        setIsLocked(false);
      }
    };

    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);

    // High performance lerp animation loop for the outer ring
    let animationId: number;
    const render = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot && ring) {
        // Dot follows cursor immediately
        dot.style.transform = `translate3d(${mouseRef.current.x}px, ${mouseRef.current.y}px, 0)`;

        // Ring follows cursor with lerp (linear interpolation)
        const lerpFactor = 0.15; // smooth momentum delay
        ringPosRef.current.x += (mouseRef.current.x - ringPosRef.current.x) * lerpFactor;
        ringPosRef.current.y += (mouseRef.current.y - ringPosRef.current.y) * lerpFactor;

        ring.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    // Hide native cursor
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(animationId);
      document.body.style.cursor = 'auto';
    };
  }, []);

  if (isMobile) return null;

  return (
    <>
      {/* Tiny inner dot */}
      <div
        id="custom-cursor-dot"
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 mix-blend-difference ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Larger outer ring */}
      <div
        id="custom-cursor-ring"
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border border-white pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out flex items-center justify-center ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          isLocked
            ? 'w-16 h-16 bg-white border-none'
            : isHovered
            ? 'w-12 h-12 bg-white/10 border-white/40 backdrop-blur-[1px]'
            : 'w-8 h-8 bg-transparent'
        }`}
      >
        {isLocked && cursorText && (
          <span 
            id="custom-cursor-text"
            className="text-[9px] font-mono tracking-widest text-black font-extrabold animate-fade-in"
          >
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
}

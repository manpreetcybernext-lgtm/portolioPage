import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [percent, setPercent] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Exact requested percentages
    const steps = [0, 10, 35, 58, 76, 100];
    let currentStep = 0;

    const interval = setInterval(() => {
      if (currentStep < steps.length - 1) {
        currentStep++;
        setPercent(steps[currentStep]);
      } else {
        clearInterval(interval);
        // We reached 100%! Start the reveal animations
        setTimeout(() => {
          setIsFadingOut(true);
          // Wait for scaling and slide-up animation to finish
          setTimeout(() => {
            setIsDone(true);
            onComplete();
          }, 850);
        }, 500);
      }
    }, 350); // Balanced speed for total ~2-2.2 seconds duration

    return () => clearInterval(interval);
  }, [onComplete]);

  if (isDone) return null;

  return (
    <div
      id="loading-screen-container"
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center bg-[#000000] transition-transform duration-800 ease-in-out-expo ${
        isFadingOut ? '-translate-y-full' : 'translate-y-0'
      }`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.85, 0, 0.15, 1)'
      }}
    >
      <div 
        id="loading-logo-wrapper"
        className="relative flex flex-col items-center"
      >
        {/* Sleek, luxurious monogram */}
        <div
          id="loading-logo-icon"
          className={`w-24 h-24 mb-8 flex items-center justify-center rounded-full border border-white/10 bg-[#080808]/80 backdrop-blur-md relative overflow-hidden transition-all duration-800 ease-in-out-expo ${
            isFadingOut ? 'scale-[3.5] opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          {/* Accent Glow Backing */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#7C5CFC]/20 to-[#00D1FF]/20 opacity-50 animate-pulse" />
          <svg
            className="w-10 h-10 text-white z-10 relative"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M30 25C30 25 45 15 65 25C85 35 85 65 65 75C45 85 30 75 30 75"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M30 50H70"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              className="opacity-40"
            />
            <circle cx="30" cy="50" r="8" fill="#7C5CFC" />
          </svg>
        </div>

        {/* Loading Progress Indicator */}
        <div
          id="loading-percentage-wrapper"
          className={`flex flex-col items-center transition-opacity duration-300 ${
            isFadingOut ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {/* Number tracking */}
          <div className="h-20 overflow-hidden flex items-end">
            <span 
              id="loading-percentage-text"
              className="font-sans text-6xl md:text-8xl font-black tracking-tighter text-white select-none leading-none"
            >
              {percent}%
            </span>
          </div>
          
          <div className="w-48 h-[1px] bg-white/10 mt-6 relative overflow-hidden">
            <div
              id="loading-progress-bar"
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#7C5CFC] to-[#00D1FF] transition-all duration-300 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
          
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest mt-4">
            Initializing Craftsmanship
          </span>
        </div>
      </div>

      {/* Decorative side panel lines */}
      <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block" />
      <div className="absolute right-10 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block" />
    </div>
  );
}

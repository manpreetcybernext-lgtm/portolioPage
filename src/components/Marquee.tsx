export default function Marquee() {
  const marqueeItems = [
    'Creative Developer',
    'Interactive Experiences',
    'GSAP Animation',
    'Three.js',
    'Frontend Engineer',
    'UI Animation',
  ];

  // Repeat the items list to ensure seamless looping at any resolution
  const displayItems = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <section
      id="marquee"
      className="relative w-full py-12 bg-[#111111] overflow-hidden border-y border-white/5 flex items-center justify-center select-none"
    >
      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      {/* Ticker Track */}
      <div 
        id="marquee-track"
        className="flex whitespace-nowrap gap-12 group/marquee cursor-none"
        data-cursor="open"
      >
        <div className="flex gap-12 animate-marquee group-hover/marquee:[animation-play-state:paused]">
          {displayItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-12">
              <span className="text-4xl md:text-6xl font-black text-white/15 hover:text-white uppercase tracking-tighter transition-colors duration-300">
                {item}
              </span>
              {/* Abstract bullet point spacer */}
              <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-[#7C5CFC] to-[#00D1FF]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

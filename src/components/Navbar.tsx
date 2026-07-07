import { useEffect, useState } from 'react';
import MagneticButton from './MagneticButton';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getUTCHours()).padStart(2, '0');
      const minutes = String(now.getUTCMinutes()).padStart(2, '0');
      const seconds = String(now.getUTCSeconds()).padStart(2, '0');
      setCurrentTime(`LONDON / ${hours}:${minutes}:${seconds} GMT`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'timeline', label: 'Process' },
    { id: 'testimonials', label: 'Feedback' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-[#080808]/70 backdrop-blur-md border-b border-white/5 shadow-lg'
            : 'py-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Monogram */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-1 group relative cursor-none text-lg md:text-xl font-bold tracking-tighter font-display text-white uppercase hover:scale-102 transition-transform duration-300"
            data-cursor="open"
          >
            MANPREET<span className="text-[#7C5CFC]">.</span>STERLING
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-4 py-2 text-xs uppercase font-semibold tracking-[0.25em] cursor-none transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-[#9A9A9A] hover:text-white'
                  }`}
                  data-cursor="open"
                >
                  <span className="relative z-10">{link.label}</span>
                  {/* Underline or indicator of active link */}
                  <span
                    className={`absolute bottom-1 left-4 right-4 h-[1px] bg-gradient-to-r from-[#7C5CFC] to-[#00D1FF] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Desktop Right Info and CTA */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-mono select-none">
              {currentTime}
            </div>
            <MagneticButton
              onClick={() => handleLinkClick('contact')}
              className="px-5 py-2.5 bg-white/5 border border-white/10 hover:border-white/30 text-white font-mono text-[10px] tracking-wider uppercase rounded-full transition-all duration-300"
              magneticStrength={0.25}
              data-cursor="open"
            >
              Let's Talk
            </MagneticButton>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full border border-white/10 bg-white/5 z-50 cursor-none"
            aria-label="Toggle Menu"
            data-cursor="open"
          >
            <div className="w-5 h-4 flex flex-col justify-between relative">
              <span
                className={`w-5 h-[2px] bg-white rounded transition-transform duration-300 origin-center ${
                  isMobileOpen ? 'rotate-45 translate-y-[7px]' : ''
                }`}
              />
              <span
                className={`w-5 h-[2px] bg-white rounded transition-opacity duration-300 ${
                  isMobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`w-5 h-[2px] bg-white rounded transition-transform duration-300 origin-center ${
                  isMobileOpen ? '-rotate-45 -translate-y-[7px]' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Full-screen Mobile Menu */}
      <div
        id="mobile-nav-menu"
        className={`fixed inset-0 bg-[#000000]/98 backdrop-blur-lg z-30 transition-opacity duration-500 flex flex-col justify-center px-12 lg:hidden ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Background Grid Lines decoration */}
        <div className="absolute inset-0 flex justify-between px-12 pointer-events-none opacity-5">
          <div className="w-[1px] h-full bg-white" />
          <div className="w-[1px] h-full bg-white" />
          <div className="w-[1px] h-full bg-white" />
        </div>

        <div className="flex flex-col gap-6 relative z-10">
          <span className="text-[10px] font-mono text-[#9A9A9A] tracking-widest uppercase mb-2">
            Navigation
          </span>
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left text-3xl sm:text-4xl uppercase font-black tracking-tight flex items-center gap-4 transition-all duration-500 ${
                  isMobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${isActive ? 'text-white' : 'text-neutral-600 hover:text-white'}`}
                style={{ transitionDelay: `${0.1 + idx * 0.05}s` }}
              >
                <span className="text-xs font-mono text-[#7C5CFC]">0{idx + 1}.</span>
                <span className="relative">
                  {link.label}
                  {isActive && (
                    <span className="absolute -right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#00D1FF]" />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile menu footinfo */}
        <div
          className={`absolute bottom-12 left-12 right-12 flex flex-col sm:flex-row justify-between gap-4 border-t border-white/10 pt-6 transition-all duration-700 ${
            isMobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
          style={{ transitionDelay: '0.45s' }}
        >
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              Social Links
            </span>
            <div className="flex gap-4 text-xs font-mono text-[#9A9A9A]">
              <a href="#github" className="hover:text-white transition-colors duration-200">
                GitHub
              </a>
              <a href="#linkedin" className="hover:text-white transition-colors duration-200">
                LinkedIn
              </a>
              <a href="#awwwards" className="hover:text-white transition-colors duration-200">
                Awwwards
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              Inquiries
            </span>
            <span className="text-xs text-white font-mono">manpreet.cybernext@gmail.com</span>
          </div>
        </div>
      </div>
    </>
  );
}

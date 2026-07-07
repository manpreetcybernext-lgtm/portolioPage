import { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, MessageSquare, Mail, Copy, Check } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Footer() {
  const [rotation, setRotation] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Rotation proportional to scroll offset
      setRotation(window.scrollY * 0.35);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('manpreet.cybernext@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer
      id="footer"
      className="relative bg-[#080808] pt-24 pb-12 flex flex-col justify-end overflow-hidden"
    >
      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-12 w-full relative z-10 flex flex-col gap-16">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Email Copy Box (Col 5) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
              Digital Coordinates
            </span>
            <div
              onClick={handleCopyEmail}
              className="group p-6 bg-[#111111] border border-white/5 rounded-2xl flex items-center justify-between cursor-none hover:border-[#7C5CFC]/30 transition-all duration-300"
              data-cursor="open"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono text-[#9A9A9A] uppercase tracking-wider">
                  Direct Inquiries
                </span>
                <span className="text-sm font-semibold text-white group-hover:text-[#00D1FF] transition-colors duration-200">
                  manpreet.cybernext@gmail.com
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0 group-hover:bg-[#7C5CFC] group-hover:text-white transition-all duration-300">
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </div>
            </div>
            
            {/* Copied visual notification bar */}
            <div
              className={`text-[10px] font-mono uppercase text-green-400 tracking-wider flex items-center gap-1.5 transition-all duration-300 ${
                copied ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
              <span>Copied successfully to local clipboard.</span>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-2" />

          {/* Social connections (Col 5) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
              Connected Networks
            </span>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="#github"
                className="group flex items-center gap-3 p-4 bg-[#111111] border border-white/5 rounded-xl text-xs font-mono text-[#9A9A9A] hover:text-white hover:border-white/10 transition-all duration-300 cursor-none"
                data-cursor="open"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href="#linkedin"
                className="group flex items-center gap-3 p-4 bg-[#111111] border border-white/5 rounded-xl text-xs font-mono text-[#9A9A9A] hover:text-white hover:border-white/10 transition-all duration-300 cursor-none"
                data-cursor="open"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#awwwards"
                className="group flex items-center gap-3 p-4 bg-[#111111] border border-white/5 rounded-xl text-xs font-mono text-[#9A9A9A] hover:text-white hover:border-white/10 transition-all duration-300 cursor-none"
                data-cursor="open"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Awwwards</span>
              </a>
              <a
                href="#email"
                className="group flex items-center gap-3 p-4 bg-[#111111] border border-white/5 rounded-xl text-xs font-mono text-[#9A9A9A] hover:text-white hover:border-white/10 transition-all duration-300 cursor-none"
                data-cursor="open"
              >
                <Mail className="w-4 h-4" />
                <span>Enquiries</span>
              </a>
            </div>
          </div>

        </div>

        {/* Huge brand visual base (Editorial Typography) */}
        <div className="relative border-t border-white/5 pt-12 mt-12 flex flex-col md:flex-row items-center justify-between gap-12">
          
          <h1 className="text-6xl sm:text-9xl md:text-[140px] font-black tracking-tighter text-white/5 uppercase select-none leading-none w-full text-center md:text-left">
            MANPREET
          </h1>

          {/* Scroll Back to Top Interactive Button */}
          <div className="shrink-0">
            <MagneticButton
              onClick={scrollToTop}
              className="w-16 h-16 rounded-full bg-white text-black hover:bg-[#7C5CFC] hover:text-white flex items-center justify-center shadow-2xl transition-all duration-300"
              magneticStrength={0.3}
              data-cursor="open"
              aria-label="Back to Top"
            >
              <ArrowUp
                className="w-6 h-6 transition-transform duration-75"
                style={{
                  transform: `rotate(${rotation}deg)`,
                }}
              />
            </MagneticButton>
          </div>

        </div>

        {/* Lower copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/5 pt-8 text-[10px] font-mono text-neutral-500">
          <span>© 2026 Manpreet S. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white transition-colors cursor-none" data-cursor="open">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors cursor-none" data-cursor="open">Terms of Service</a>
          </div>
          <span>Built with React, Vite & Kinetic physics.</span>
        </div>

      </div>
    </footer>
  );
}

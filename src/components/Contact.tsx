import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2 } from 'lucide-react';
import MagneticButton from './MagneticButton';
import GSAPReveal from './GSAPReveal';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleFocus = (field: string) => {
    setFocusedField(field);
  };

  const handleBlur = (field: string) => {
    if (focusedField === field) setFocusedField(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (hasError) setHasError(false); // reset error shake on input change
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setHasError(true);
      // Trigger a standard CSS element shake by setting a temporary class state
      setTimeout(() => setHasError(false), 600);
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Gorgeous celebratory confetti burst
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#7C5CFC', '#00D1FF', '#ffffff', '#171717']
      });

      // Reset form after a duration
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', email: '', message: '' });
      }, 5000);
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#080808] py-24 md:py-32 flex flex-col justify-center overflow-hidden border-b border-white/5"
    >
      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-12 w-full z-10">
        
        {/* Editorial introduction */}
        <GSAPReveal>
          <div>
            <span className="text-xs font-mono text-[#7C5CFC] tracking-widest uppercase mb-4 block animate-pulse">
              02 / Collaboration
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-16">
              LET'S BUILD <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white/80 to-[#9A9A9A]">
                SOMETHING AMAZING.
              </span>
            </h2>
          </div>
        </GSAPReveal>

        {/* Form area */}
        <div className="relative">
          {isSuccess ? (
            /* Success Reveal Card */
            <div className="p-8 md:p-12 rounded-3xl bg-[#111111]/80 backdrop-blur-md border border-white/10 text-center flex flex-col items-center gap-6 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-[#00D1FF]/25 border border-[#00D1FF]/50 flex items-center justify-center text-[#00D1FF] animate-pulse">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-black uppercase text-white tracking-tight">
                  Message Dispatched!
                </h3>
                <p className="text-xs text-[#9A9A9A] max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out. Your transmission was encrypted and logged. I will contact you shortly to synchronize.
                </p>
              </div>
            </div>
          ) : (
            /* Contact Feedback Form */
            <form
              onSubmit={handleSubmit}
              className={`flex flex-col gap-8 transition-transform duration-300 ${
                hasError ? 'animate-shake' : ''
              }`}
            >
              
              {/* Name Field */}
              <div className="relative border-b border-white/10 group">
                <input
                  type="text"
                  name="name"
                  id="name-input"
                  value={formData.name}
                  onFocus={() => handleFocus('name')}
                  onBlur={() => handleBlur('name')}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full bg-transparent border-none py-4 text-sm text-white focus:outline-none focus:ring-0 peer cursor-none"
                />
                <label
                  htmlFor="name-input"
                  className={`absolute left-0 bottom-4 text-xs font-mono text-neutral-500 uppercase tracking-widest pointer-events-none transition-all duration-300 ${
                    focusedField === 'name' || formData.name
                      ? '-translate-y-8 text-white scale-90 text-[#7C5CFC]'
                      : 'translate-y-0 scale-100'
                  }`}
                >
                  Your Name [ * ]
                </label>
                {/* Glowing border animator */}
                <div
                  className={`absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-[#7C5CFC] to-[#00D1FF] transition-all duration-500 origin-left ${
                    focusedField === 'name' ? 'w-full scale-x-100' : 'w-0 scale-x-0'
                  }`}
                />
              </div>

              {/* Email Field */}
              <div className="relative border-b border-white/10 group">
                <input
                  type="email"
                  name="email"
                  id="email-input"
                  value={formData.email}
                  onFocus={() => handleFocus('email')}
                  onBlur={() => handleBlur('email')}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full bg-transparent border-none py-4 text-sm text-white focus:outline-none focus:ring-0 peer cursor-none"
                />
                <label
                  htmlFor="email-input"
                  className={`absolute left-0 bottom-4 text-xs font-mono text-neutral-500 uppercase tracking-widest pointer-events-none transition-all duration-300 ${
                    focusedField === 'email' || formData.email
                      ? '-translate-y-8 text-white scale-90 text-[#00D1FF]'
                      : 'translate-y-0 scale-100'
                  }`}
                >
                  Your Email Address [ * ]
                </label>
                {/* Glowing border animator */}
                <div
                  className={`absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-[#7C5CFC] to-[#00D1FF] transition-all duration-500 origin-left ${
                    focusedField === 'email' ? 'w-full scale-x-100' : 'w-0 scale-x-0'
                  }`}
                />
              </div>

              {/* Message Field */}
              <div className="relative border-b border-white/10 group">
                <textarea
                  name="message"
                  id="message-input"
                  rows={4}
                  value={formData.message}
                  onFocus={() => handleFocus('message')}
                  onBlur={() => handleBlur('message')}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full bg-transparent border-none py-4 text-sm text-white focus:outline-none focus:ring-0 peer resize-none cursor-none"
                />
                <label
                  htmlFor="message-input"
                  className={`absolute left-0 top-4 text-xs font-mono text-neutral-500 uppercase tracking-widest pointer-events-none transition-all duration-300 ${
                    focusedField === 'message' || formData.message
                      ? '-translate-y-8 text-white scale-90 text-[#7C5CFC]'
                      : 'translate-y-0 scale-100'
                  }`}
                >
                  Project Details [ * ]
                </label>
                {/* Glowing border animator */}
                <div
                  className={`absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-[#7C5CFC] to-[#00D1FF] transition-all duration-500 origin-left ${
                    focusedField === 'message' ? 'w-full scale-x-100' : 'w-0 scale-x-0'
                  }`}
                />
              </div>

              {/* Submit CTA */}
              <div className="mt-4 flex items-center justify-between flex-wrap gap-4">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                  {hasError ? '⚠ Please complete all highlighted fields.' : '[ Strictly confidential transmission ]'}
                </span>
                
                <MagneticButton
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-all duration-300 flex items-center gap-3 relative overflow-hidden"
                  data-cursor="open"
                >
                  {isSubmitting ? (
                    <>
                      {/* Loading Spinner */}
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </MagneticButton>
              </div>

            </form>
          )}
        </div>

      </div>
    </section>
  );
}

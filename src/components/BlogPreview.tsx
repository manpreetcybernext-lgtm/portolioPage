import { BLOG_PREVIEWS } from '../data';
import { ArrowUpRight } from 'lucide-react';
import GSAPReveal from './GSAPReveal';

export default function BlogPreview() {
  return (
    <section
      id="blog"
      className="relative min-h-screen bg-[#080808] py-24 md:py-32 flex flex-col justify-center overflow-hidden border-b border-white/5"
    >
      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      {/* Header Container */}
      <GSAPReveal>
        <div className="max-w-7xl mx-auto px-12 w-full mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
          <div>
            <span className="text-xs font-mono text-[#7C5CFC] tracking-widest uppercase mb-3 block animate-pulse">
              Perspectives
            </span>
            <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
              TECHNICAL ESSAYS
            </h2>
          </div>
          <p className="text-xs md:text-sm text-[#9A9A9A] max-w-sm leading-relaxed font-mono mb-2">
            [ Case details, design system concepts, animation frame performance, and standard creative workflows. ]
          </p>
        </div>
      </GSAPReveal>

      {/* Blog Cards Grid */}
      <div className="max-w-7xl mx-auto px-12 w-full z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_PREVIEWS.map((article) => (
            <div
              key={article.id}
              className="group relative rounded-3xl overflow-hidden bg-[#111111] border border-white/5 flex flex-col cursor-none hover:border-white/10 transition-all duration-300"
              data-cursor="open"
            >
              {/* Image Container with zoom aspect */}
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 select-none pointer-events-none"
                  loading="lazy"
                />
                {/* Accent overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Text content details */}
              <div className="p-8 flex flex-col justify-between flex-1">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#9A9A9A]">
                    <span className="uppercase tracking-widest text-[#7C5CFC] font-semibold">
                      {article.category}
                    </span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold uppercase text-white tracking-tight leading-snug group-hover:text-[#00D1FF] transition-colors duration-200 mt-2">
                    {article.title}
                  </h3>
                </div>

                {/* Read More Section with Sliding Arrow */}
                <div className="flex items-center justify-between pt-8 mt-8 border-t border-white/5">
                  <span className="text-[10px] font-mono text-white tracking-widest uppercase font-bold">
                    Read Essay
                  </span>
                  
                  {/* Sliding Arrow container */}
                  <div className="w-8 h-8 rounded-full border border-white/10 group-hover:border-white group-hover:bg-white text-white group-hover:text-black flex items-center justify-center transition-all duration-300 overflow-hidden">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45" />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

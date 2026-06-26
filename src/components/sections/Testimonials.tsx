'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { useCursor } from '../shared/providers';

// Testimonials data mapped to e-commerce and agency client interactions
const testimonialsData = [
  {
    quote: "Mahfuz rebuilt our complete D2C Shopify checkout flow and optimized our Meta Ads budget. The results were immediate—our customer acquisition cost dropped by 30% and we scaled our ROAS to an all-time high of 3.2x. He is a rare hybrid who understands both full-stack engineering and performance marketing.",
    name: "Sarah Jenkins",
    role: "CEO & Founder",
    company: "TrendThread D2C",
    rating: 5
  },
  {
    quote: "The marketing automation dashboard Mahfuz engineered for CYOS has completely transformed our operations. We can now monitor Meta and Google campaigns across 12 client profiles simultaneously. The automated budget rules he scripted save our strategists hours every week.",
    name: "Tanvir Rahman",
    role: "Operations Director",
    company: "CYOS Agency",
    rating: 5
  },
  {
    quote: "Mahfuz engineered a custom content scheduling system that allowed our brand managers to queue and moderate social engagement across multiple platforms. His code is extremely clean, and his marketing instinct ensures every pixel has conversion in mind.",
    name: "Sophia Chen",
    role: "Digital Growth Lead",
    company: "Nexgen Clients",
    rating: 5
  }
];

export default function Testimonials() {
  const { setCursorType } = useCursor();
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative w-full py-20 md:py-32 bg-[#030611]/30 overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-left">
          <span className="text-xs font-mono tracking-[0.3em] text-primary uppercase block mb-2">
            [ 05. / SOCIAL PROOF ]
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white font-heading">
            Client <span className="text-slate-400">Feedback</span>.
          </h2>
        </div>

        {/* Testimonial Draggable Slide Frame */}
        <div className="max-w-4xl mx-auto relative">
          {/* Quote Icon watermark behind card */}
          <Quote 
            size={180} 
            className="absolute -top-16 -left-12 text-primary/5 pointer-events-none select-none -z-10" 
          />

          {/* Active Review Glass Card */}
          <div 
            className="p-8 md:p-12 rounded-[2.5rem] glass-card border border-white/5 relative z-10 space-y-6 shadow-2xl transition-all duration-500"
          >
            {/* Stars rating */}
            <div className="flex gap-1.5 justify-start text-amber-500">
              {[...Array(current.rating)].map((_, idx) => (
                <Star key={idx} size={16} fill="currentColor" className="drop-shadow-[0_0_5px_rgba(245,158,11,0.5)]" />
              ))}
            </div>

            {/* Review text */}
            <p className="text-sm sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed italic text-left select-none">
              &ldquo;{current.quote}&rdquo;
            </p>

            {/* Divider */}
            <div className="h-[1px] w-full bg-white/5" />

            {/* Reviewer Details */}
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div className="text-left">
                <h4 className="text-base font-bold text-white font-heading">
                  {current.name}
                </h4>
                <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mt-0.5">
                  {current.role} &bull; <span className="text-primary">{current.company}</span>
                </p>
              </div>

              {/* Slider Arrows controls */}
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-full bg-slate-900 border border-white/5 hover:border-primary/40 hover:text-primary transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setCursorType('project-view')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 rounded-full bg-slate-900 border border-white/5 hover:border-primary/40 hover:text-primary transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setCursorType('project-view')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-8 bg-primary' : 'w-2 bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

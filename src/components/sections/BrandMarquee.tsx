'use client';

import { useCursor } from '../shared/providers';

// Define the brand names with premium typographic designs representing different corporate/startup identities
const brands = [
  { name: 'NEXTBRAND IT', style: 'font-heading font-extrabold tracking-tighter text-base sm:text-lg text-slate-400 hover:text-white transition-colors duration-300' },
  { name: 'SHAFZ D2C', style: 'font-serif italic font-bold tracking-widest text-base sm:text-lg text-slate-400 hover:text-rose-400 transition-colors duration-300' },
  { name: 'CYOS MARKETING', style: 'font-mono font-black tracking-tight text-xs sm:text-sm text-slate-400 hover:text-emerald-400 transition-colors duration-300' },
  { name: 'NEXGEN DIGITAL', style: 'font-sans font-medium tracking-[0.2em] text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-300' },
  { name: 'TRENDTHREAD', style: 'font-serif font-semibold tracking-normal text-base sm:text-lg text-slate-400 hover:text-purple-400 transition-colors duration-300' },
  { name: 'APEX SaaS', style: 'font-sans font-black italic tracking-tighter text-base sm:text-lg text-slate-400 hover:text-primary transition-colors duration-300' }
];

export default function BrandMarquee() {
  const { setCursorType } = useCursor();

  // Duplicate the array to ensure a seamless infinite loop scrolling effect
  const doubleBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <div 
      className="relative w-full py-8 bg-[#02040a]/80 border-y border-white/5 overflow-hidden backdrop-blur-sm z-20"
      onMouseEnter={() => setCursorType('project-view')}
      onMouseLeave={() => setCursorType('default')}
      data-cursor-text="BRANDS"
    >
      {/* Soft gradient fades on left and right edges for smooth visual transitions */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#02040a] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#02040a] to-transparent z-10 pointer-events-none" />

      {/* Scrolling Marquee belt */}
      <div className="flex overflow-hidden select-none w-full">
        <div className="animate-marquee flex items-center gap-16 sm:gap-24 whitespace-nowrap">
          {doubleBrands.map((brand, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-6 sm:gap-8 cursor-pointer"
            >
              {/* Typographic Logo */}
              <span className={`${brand.style}`}>
                {brand.name}
              </span>
              
              {/* Abstract decorative geometric dot divider */}
              <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

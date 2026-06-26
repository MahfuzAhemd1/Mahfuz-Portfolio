'use client';

import { ArrowUpRight } from 'lucide-react';
import { useCursor } from '../shared/providers';

const blogPosts = [
  {
    category: 'E-Commerce Growth',
    date: 'JUN 15, 2026',
    title: 'How We Scaled a D2C Fashion Brand by 3x Using Meta Ads',
    description: 'A deep dive into the exact full-funnel structure, budget optimization rules, and retargeting segments we used to scale Shafz e-commerce campaigns.',
    readTime: '6 MIN READ',
    link: '#'
  },
  {
    category: 'Web Engineering',
    date: 'MAY 28, 2026',
    title: 'Building Web Apps with Conversion Optimization in Mind',
    description: 'Why load speed is a marketing metric. How optimizing Largest Contentful Paint (LCP) and visual layout stability directly impacts checkout conversion rates.',
    readTime: '5 MIN READ',
    link: '#'
  },
  {
    category: 'Marketing Tech',
    date: 'APR 12, 2026',
    title: 'The Power of Custom Marketing Dashboards for Ad Teams',
    description: 'How integrating Meta & Google Ads APIs into a custom Next.js dashboard saves hours of manual reporting and enables rules-based automated bidding.',
    readTime: '8 MIN READ',
    link: '#'
  }
];

export default function BlogPreview() {
  const { setCursorType } = useCursor();

  return (
    <section
      id="blog"
      className="relative w-full py-20 md:py-32 bg-[#050816] overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-left">
          <span className="text-xs font-mono tracking-[0.3em] text-primary uppercase block mb-2">
            [ 06. / JOURNAL ]
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white font-heading">
            Latest <span className="text-slate-400">Articles</span>.
          </h2>
        </div>

        {/* Editorial Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <article
              key={idx}
              className="p-8 rounded-3xl glass-card border border-white/5 relative group hover:border-primary/30 hover:shadow-2xl flex flex-col justify-between items-start text-left cursor-pointer"
              onMouseEnter={() => setCursorType('project-view')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="space-y-4 w-full">
                {/* Meta details */}
                <div className="flex justify-between items-center text-[9px] font-mono tracking-wider text-slate-500">
                  <span className="text-primary uppercase tracking-widest bg-primary/10 border border-primary/10 px-2 py-0.5 rounded">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors duration-300 leading-snug font-heading">
                  {post.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {post.description}
                </p>
              </div>

              {/* Bottom footer elements */}
              <div className="flex justify-between items-center w-full mt-8 pt-4 border-t border-white/5">
                <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold">
                  {post.readTime}
                </span>

                {/* Glowing arrow button */}
                <div className="p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-400 group-hover:text-white group-hover:border-primary/40 group-hover:bg-slate-800 transition-all duration-300">
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

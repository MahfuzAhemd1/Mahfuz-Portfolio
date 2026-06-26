'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { useCursor } from '../shared/providers';

// Define the timeline items extracted from the resumes
const timelineData = [
  {
    role: 'Technical Project Manager',
    company: 'NextBrand IT',
    period: '2026 - PRESENT',
    description: 'Orchestrating technical development pipelines, managing client project lifecycles, and coordinating cross-functional engineering teams to deliver high-converting software products.',
    icon: Briefcase,
    type: 'work'
  },
  {
    role: 'Digital Marketing Strategist',
    company: 'CYOS',
    period: '2025 - PRESENT',
    description: 'Managing and optimizing multi-channel Meta & Google Ads campaigns. Developing full-funnel marketing strategies that combine paid ads and tailored landing pages to drive conversion rates and improve ROAS.',
    icon: Briefcase,
    type: 'work'
  },
  {
    role: 'Social Media Manager',
    company: 'Nexgen Digital Solutions',
    period: '2023 - 2024',
    description: 'Managed social media profiles for 8+ diverse clients across Facebook, Instagram, TikTok, and LinkedIn. Orchestrated calendar scheduling, created engaging shorts/reels, and tracked growth analytics.',
    icon: Briefcase,
    type: 'work'
  },
  {
    role: 'Founder & Brand Consultant',
    company: 'Shafz - D2C Fashion Brand',
    period: '2022 - PRESENT',
    description: 'Built and scaled an active fashion brand from inception to launch. Engineered and ran high-converting Meta Ads, established brand positioning, and optimized retention strategies.',
    icon: Award,
    type: 'brand'
  },
  {
    role: 'Freelance Paid Ads & Content Strategist',
    company: 'Self-Employed',
    period: '2022 - PRESENT',
    description: 'Formulated high-converting ad copy and media creatives. Managed ad budgets and ran A/B tests for e-commerce clients to maximize campaign returns.',
    icon: Briefcase,
    type: 'work'
  },
  {
    role: 'B.Sc. in Computer Science & Engineering',
    company: 'North South University',
    period: '2019 - 2026 (EXPECTED)',
    description: 'Studying core computer science theories including algorithms, databases, web technology, and software engineering. Blending coding skills with marketing tactics.',
    icon: GraduationCap,
    type: 'education'
  }
];

export default function About() {
  const { setCursorType } = useCursor();

  return (
    <section
      id="about"
      className="relative w-full py-20 md:py-32 bg-[#030611]/40 overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-left">
          <span className="text-xs font-mono tracking-[0.3em] text-primary uppercase block mb-2">
            [ 01. / THE JOURNEY ]
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white font-heading">
            Storytelling <span className="text-slate-400">&</span> Timeline.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Story Bio */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-6">
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                Engineering websites that convert. Managing projects with technical precision.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                I am the Technical Project Manager at NextBrand IT and a Computer Science student at North South University. I specialize in high-performance web engineering, software delivery coordination, and data-driven performance marketing.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                This unique intersection is where I thrive. By combining technical software engineering principles (clean code, fast load times, semantic HTML) with professional management methodologies and psychological marketing strategies (landing page optimization, CRO, and funnel architecture), I build web products that don't just sit in a browser—they drive revenue and scale businesses.
              </p>
            </div>

            {/* Quick Achievements list */}
            <div className="space-y-4 border-t border-white/5 pt-8">
              <h4 className="text-xs font-mono tracking-widest text-slate-500 uppercase font-semibold">KEY ARCHITECTURES</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 space-y-1">
                  <span className="text-primary text-lg font-bold font-heading">ROAS Focus</span>
                  <p className="text-[10px] text-slate-400 leading-normal font-mono">AD BUDGET OPTIMIZATION & GROWTH</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 space-y-1">
                  <span className="text-primary text-lg font-bold font-heading">Full-Stack Dev</span>
                  <p className="text-[10px] text-slate-400 leading-normal font-mono">NEXT.JS, TYPESCRIPT, TAILWIND</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 space-y-1">
                  <span className="text-primary text-lg font-bold font-heading">Funnel Strategy</span>
                  <p className="text-[10px] text-slate-400 leading-normal font-mono">CONVERSION RATE OPTIMIZATION</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 space-y-1">
                  <span className="text-primary text-lg font-bold font-heading">Brand Building</span>
                  <p className="text-[10px] text-slate-400 leading-normal font-mono">FOUNDATION & D2C MANAGEMENT</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Experience Vertical Timeline */}
          <div className="lg:col-span-7 relative">
            {/* The vertical timeline line */}
            <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-slate-800 -translate-x-1/2" />
            
            {/* Scroll filling animation overlay (simulate via a gradient) */}
            <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-gradient-to-b from-primary via-accent to-transparent -translate-x-1/2 opacity-60" />

            <div className="space-y-12">
              {timelineData.map((item, index) => {
                const IconComponent = item.icon;
                const isEven = index % 2 === 0;

                return (
                  <div 
                    key={index}
                    className="relative flex flex-col md:flex-row items-start md:justify-between"
                  >
                    {/* Centered chronological circle indicator */}
                    <div 
                      className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-[#050816] border border-primary/50 flex items-center justify-center -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(59,130,246,0.3)] group cursor-pointer"
                      onMouseEnter={() => setCursorType('project-view')}
                      onMouseLeave={() => setCursorType('default')}
                    >
                      <IconComponent size={12} className="text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>

                    {/* Timeline card wrapper */}
                    <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:mr-auto md:text-right' : 'md:ml-auto'}`}>
                      <div 
                        className="p-6 rounded-2xl glass-card relative group hover:border-primary/30 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
                      >
                        {/* Connecting visual pointer arrow (hidden on mobile) */}
                        <div 
                          className={`hidden md:block absolute top-6 w-0 h-0 border-y-8 border-y-transparent z-10 ${
                            isEven 
                              ? '-right-4 border-l-8 border-l-slate-900/40' 
                              : '-left-4 border-r-8 border-r-slate-900/40'
                          }`}
                        />

                        {/* Period & Role Tag */}
                        <div className={`flex flex-wrap gap-2 mb-3 items-center ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                          <span className="text-[9px] font-mono tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/10 uppercase">
                            {item.period}
                          </span>
                          <span className="text-[9px] font-mono tracking-widest text-slate-400 bg-slate-900 border border-white/5 px-2 py-0.5 rounded uppercase">
                            {item.company}
                          </span>
                        </div>

                        {/* Heading */}
                        <h4 className="text-base font-bold text-white mb-2 leading-snug font-heading">
                          {item.role}
                        </h4>

                        {/* Description */}
                        <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

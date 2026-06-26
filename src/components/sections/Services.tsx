'use client';

import { useEffect, useRef } from 'react';
import { 
  Code2, 
  Target, 
  Sparkles, 
  TrendingUp, 
  Zap, 
  Search, 
  Megaphone, 
  Share2, 
  Compass 
} from 'lucide-react';
import { useCursor } from '../shared/providers';
import gsap from 'gsap';

// Service list structured with descriptions and key deliverables
const servicesData = [
  {
    title: 'Website Development',
    subtitle: 'NEXT.JS & FULL-STACK',
    description: 'Engineering bespoke, lightning-fast web applications utilizing modern technologies. Focused on high-performance structures, scalability, and robust codebases.',
    deliverables: ['Custom Next.js & React Apps', 'Tailwind CSS Stylings', 'API Integrations', 'SEO Semantic HTML'],
    icon: Code2,
    color: 'text-blue-500',
    glow: 'rgba(59, 130, 246, 0.08)'
  },
  {
    title: 'Paid Ads (Meta & Google)',
    subtitle: 'PERFORMANCE MARKETING',
    description: 'Structuring and scaling paid advertising campaigns that convert. Custom funnel setups, precise pixel events tracking, and programmatic ad budget distributions.',
    deliverables: ['Meta Pixel & API setups', 'Google Tag Manager campaigns', 'A/B Creative testing', 'CPA & ROAS Optimizations'],
    icon: Target,
    color: 'text-cyan-500',
    glow: 'rgba(56, 189, 248, 0.08)'
  },
  {
    title: 'UI/UX Design',
    subtitle: 'FIGMA & WIREFRAMING',
    description: 'Designing elegant, conversion-focused user interfaces and immersive experiences. High-fidelity layouts, micro-interactions, and detailed brand consistency.',
    deliverables: ['Figma UI/UX Mockups', 'Interactive Prototypes', 'Responsive Layout Designs', 'Design Tokens Systems'],
    icon: Sparkles,
    color: 'text-purple-500',
    glow: 'rgba(168, 85, 247, 0.08)'
  },
  {
    title: 'SEO Optimization',
    subtitle: 'SEARCH ENGINE RANKING',
    description: 'Technical audits, site structure adjustments, and targeted keyword planning to drive organic search traffic and establish digital presence.',
    deliverables: ['Technical SEO Audits', 'Keyword Research & Mapping', 'On-Page Content Tuning', 'Core Web Vitals Optimizations'],
    icon: Search,
    color: 'text-emerald-500',
    glow: 'rgba(16, 185, 129, 0.08)'
  },
  {
    title: 'Social Media Management',
    subtitle: 'AUDIENCE & COMMUNITY',
    description: 'Managing profiles across major platforms, planning content calendars, designing creatives, scheduling reels, and tracking community engagement metrics.',
    deliverables: ['Content Calendar Plannings', 'Creative Reels & Shorts edits', 'Audience Growth Strategies', 'Community Moderation tools'],
    icon: Share2,
    color: 'text-pink-500',
    glow: 'rgba(236, 72, 153, 0.08)'
  },
  {
    title: 'Brand Strategy',
    subtitle: 'D2C & CONSULTING',
    description: 'Formulating end-to-end launch strategies, market positioning, target persona mappings, and customer retention loops to build brand equity.',
    deliverables: ['Market Competitor Analyses', 'Target Persona Mappings', 'Customer Retention loops', 'Brand Voice Guidebooks'],
    icon: Compass,
    color: 'text-amber-500',
    glow: 'rgba(245, 158, 11, 0.08)'
  }
];

function ServiceCard({ service }: { service: typeof servicesData[0] }) {
  const { setCursorType } = useCursor();
  const cardRef = useRef<HTMLDivElement>(null);
  const IconComponent = service.icon;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // Subtle tilt
      const devX = x - rect.width / 2;
      const devY = y - rect.height / 2;
      const rotX = -(devY / rect.height) * 6;
      const rotY = (devX / rect.width) * 6;

      gsap.to(card, {
        rotateX: rotX,
        rotateY: rotY,
        transformPerspective: 800,
        ease: 'power2.out',
        duration: 0.4
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        ease: 'power3.out',
        duration: 0.8
      });
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="p-8 rounded-3xl glass-card border border-white/5 relative overflow-hidden group transition-all duration-300 spotlight-card text-left flex flex-col justify-between"
      style={{
        ['--mouse-glow-color' as any]: service.glow
      } as React.CSSProperties}
      onMouseEnter={() => setCursorType('project-view')}
      onMouseLeave={() => setCursorType('default')}
    >
      {/* Spotlight backdrop mask */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${service.glow}, transparent 85%)`
        }}
      />

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[8px] font-mono tracking-[0.3em] text-slate-500 uppercase font-semibold">
              {service.subtitle}
            </span>
            <h3 className="text-lg font-bold font-heading text-white tracking-tight group-hover:text-primary transition-colors duration-300">
              {service.title}
            </h3>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 text-primary">
            <IconComponent size={20} className={service.color} />
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-400 leading-relaxed font-light">
          {service.description}
        </p>

        {/* Deliverables List */}
        <div className="space-y-2 pt-2 border-t border-white/5">
          <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase font-bold">CORE SCOPE</span>
          <div className="grid grid-cols-1 gap-1.5">
            {service.deliverables.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-[10px] text-slate-300 font-mono">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span className="uppercase tracking-wider">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full py-20 md:py-32 bg-[#050816] overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-left">
          <span className="text-xs font-mono tracking-[0.3em] text-primary uppercase block mb-2">
            [ 04. / CAPABILITIES ]
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white font-heading">
            Professional <span className="text-slate-400">Services</span>.
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => (
            <ServiceCard key={idx} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

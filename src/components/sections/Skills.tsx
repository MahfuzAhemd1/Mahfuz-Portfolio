'use client';

import { useEffect, useRef } from 'react';
import { Terminal, LineChart, Palette, Cpu, TrendingUp, PenTool } from 'lucide-react';
import { useCursor } from '../shared/providers';
import gsap from 'gsap';

// Grouped skills data mapped directly from the resumes
const skillsData = [
  {
    category: 'Web Engineering',
    icon: Terminal,
    iconColor: 'text-blue-500',
    borderColor: 'group-hover:border-blue-500/30',
    glowColor: 'rgba(59, 130, 246, 0.12)',
    skills: [
      'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 
      'React.js', 'Next.js (App)', 'Node.js', 
      'Express.js', 'Tailwind CSS', 'MongoDB', 'Firebase'
    ]
  },
  {
    category: 'Growth Marketing',
    icon: LineChart,
    iconColor: 'text-cyan-500',
    borderColor: 'group-hover:border-cyan-500/30',
    glowColor: 'rgba(56, 189, 248, 0.12)',
    skills: [
      'Search Engine Optimization (SEO)', 'Google Ads & PPC', 
      'Meta Ads (Facebook/Instagram)', 'Social Media Growth', 
      'Email Marketing Strategy', 'Conversion Rate Optimization (CRO)', 
      'Google Analytics', 'Content Strategy'
    ]
  },
  {
    category: 'Creative Design',
    icon: Palette,
    iconColor: 'text-purple-500',
    borderColor: 'group-hover:border-purple-500/30',
    glowColor: 'rgba(168, 85, 247, 0.12)',
    skills: [
      'Figma (UI/UX)', 'Adobe Photoshop', 
      'Adobe Illustrator', 'Adobe Premiere Pro'
    ]
  }
];

function SkillCategoryCard({ item }: { item: typeof skillsData[0] }) {
  const { setCursorType } = useCursor();
  const cardRef = useRef<HTMLDivElement>(null);
  const IconComponent = item.icon;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update CSS variables for the mouse spotlight effect
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D Tilt calculation
      const devX = x - rect.width / 2;
      const devY = y - rect.height / 2;
      const rotX = -(devY / rect.height) * 10; // max 10 degrees tilt
      const rotY = (devX / rect.width) * 10;

      gsap.to(card, {
        rotateX: rotX,
        rotateY: rotY,
        transformPerspective: 1000,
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
      className={`relative p-8 rounded-3xl glass-card overflow-hidden group border border-white/5 transition-all duration-300 spotlight-card hover:shadow-2xl`}
      style={{
        // Override global spotlight color with specific category glow
        ['--mouse-glow-color' as any]: item.glowColor
      } as React.CSSProperties}
      onMouseEnter={() => setCursorType('project-view')}
      onMouseLeave={() => setCursorType('default')}
    >
      {/* Spotlight custom background mask */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${item.glowColor}, transparent 80%)`
        }}
      />

      <div className="relative z-10 space-y-6">
        {/* Category Header */}
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-white/5 shadow-inner">
            <IconComponent size={24} className={item.iconColor} />
          </div>
          <h3 className="text-xl font-bold font-heading text-white tracking-tight">
            {item.category}
          </h3>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-white/5" />

        {/* Skills Grid */}
        <div className="flex flex-wrap gap-2.5">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-xl bg-slate-950/40 border border-white/5 hover:border-primary/20 text-[10px] font-mono tracking-widest text-slate-300 hover:text-white transition-all duration-300 cursor-pointer select-none"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full py-20 md:py-32 bg-[#050816] overflow-hidden"
    >
      {/* Glow accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-left">
          <span className="text-xs font-mono tracking-[0.3em] text-primary uppercase block mb-2">
            [ 02. / COMPETENCIES ]
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white font-heading">
            Interactive <span className="text-slate-400">Skills</span> Grid.
          </h2>
        </div>

        {/* Skills Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((item, idx) => (
            <SkillCategoryCard key={idx} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

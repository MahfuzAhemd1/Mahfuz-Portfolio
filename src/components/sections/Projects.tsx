'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ExternalLink, ZoomIn, X, BarChart3, ShieldCheck, Zap } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { useCursor } from '../shared/providers';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import gsap from 'gsap';

// Project specifications mapping resume highlights
const projectsData = [
  {
    id: 1,
    title: 'Shafz D2C E-commerce Platform',
    category: 'Development',
    tags: ['E-commerce', 'Full-Stack', 'Brand Strategy'],
    image: '/images/project-shafz.png',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Stripe API', 'MongoDB'],
    metric: '3.2x ROAS & +45% Conversions',
    metricIcon: BarChart3,
    description: 'Designed, built, and optimized a high-converting full-stack D2C fashion platform from concept to scale. Features lightning-fast page loading speeds, custom checkout optimization, and integrated Meta ads pixel tracking to build detailed target audiences.',
    github: '#',
    live: 'https://sites.google.com/view/mahfuz-ahmed-nirob',
    achievements: [
      'Engineered custom checkout funnel reducing cart abandonment by 28%.',
      'Integrated advanced Facebook Pixel events tracking for targeted retargeting.',
      'Achieved a 98/100 Google Lighthouse mobile performance rating.',
      'Built custom dashboard to track order value, repeat purchases, and real-time revenue.'
    ]
  },
  {
    id: 2,
    title: 'CYOS Meta Ads Automation System',
    category: 'Marketing',
    tags: ['Marketing Tech', 'Data Analytics', 'Paid Advertising'],
    image: '/images/project-cyos.png',
    tech: ['Python', 'React', 'Meta Ads API', 'Google Ads API', 'Tailwind', 'PostgreSQL'],
    metric: 'Managed $25k+ Ad Budgets',
    metricIcon: ShieldCheck,
    description: 'A custom marketing dashboard and automated bidding platform built for CYOS clients. Tracks Facebook & Google Ads performance in real-time, conducts automatic A/B testing on ad creatives, and optimizes budget distribution based on CPA targets.',
    github: '#',
    live: '#',
    achievements: [
      'Designed real-time ROAS and conversion tracking dashboard integrating Meta & Google APIs.',
      'Developed rule-based automated budget allocation script reducing CPA by 15%.',
      'Implemented automated creative A/B testing system scaling campaigns with positive returns.',
      'Delivered detailed analytics reporting for multi-client account architectures.'
    ]
  },
  {
    id: 3,
    title: 'Nexgen Client Growth Orchestrator',
    category: 'Development',
    tags: ['SaaS', 'Automation', 'Social Media'],
    image: '/images/project-nexgen.png',
    tech: ['TypeScript', 'React', 'Express', 'MongoDB', 'Tailwind CSS', 'BullMQ'],
    metric: '8+ Client Profiles Managed',
    metricIcon: Zap,
    description: 'A social media scheduling and engagement dashboard designed for Nexgen Digital Solutions clients. Enables multi-platform scheduling (Facebook, Instagram, TikTok, LinkedIn), tracks follower analytics, and automates comments moderation.',
    github: '#',
    live: '#',
    achievements: [
      'Built highly interactive scheduler calendar supporting drag-and-drop posting times.',
      'Implemented automatic analytics reports delivering insights on reach, impressions, and engagement.',
      'Structured background workers (BullMQ) to handle queue scheduling with zero downtime.',
      'Designed responsive mobile layout for on-the-go client dashboard access.'
    ]
  }
];

function ProjectCard({ project, onOpen }: { project: typeof projectsData[0]; onOpen: () => void }) {
  const { setCursorType } = useCursor();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Spotlight gradients variables
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D Tilt calculation
      const devX = x - rect.width / 2;
      const devY = y - rect.height / 2;
      const rotX = -(devY / rect.height) * 8; // max 8 degrees
      const rotY = (devX / rect.width) * 8;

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
      onClick={onOpen}
      className="relative p-4 rounded-[2rem] glass-card overflow-hidden group border border-white/5 cursor-pointer spotlight-card"
      onMouseEnter={() => setCursorType('project-view')}
      onMouseLeave={() => setCursorType('default')}
      data-cursor-text="VIEW"
    >
      {/* Visual Image container */}
      <div className="relative aspect-[1.5/1] rounded-[1.6rem] overflow-hidden bg-slate-950 mb-6 group-hover:shadow-lg transition-shadow duration-500">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Subtle glass dark overlay on hover */}
        <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors duration-500 flex items-center justify-center">
          <div className="p-3.5 rounded-full bg-[#050816]/90 border border-white/10 scale-0 group-hover:scale-100 transition-transform duration-500 text-primary shadow-xl">
            <ZoomIn size={18} />
          </div>
        </div>

        {/* Hovering category tag on image */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-sm border border-white/5 text-[9px] font-mono tracking-widest text-slate-300">
          {project.category.toUpperCase()}
        </div>
      </div>

      {/* Details info */}
      <div className="px-3 pb-3 space-y-3 text-left">
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors duration-300 leading-snug font-heading">
            {project.title}
          </h3>
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed font-light line-clamp-2">
          {project.description}
        </p>

        {/* Dynamic Metric Tag */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/10 text-[9px] font-mono tracking-wide text-primary">
          <project.metricIcon size={12} />
          <span>{project.metric}</span>
        </div>

        {/* Mini tech tokens list */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.slice(0, 3).map((item) => (
            <span
              key={item}
              className="text-[9px] font-mono tracking-widest text-slate-500 bg-slate-950/40 border border-white/5 px-2 py-0.5 rounded"
            >
              {item.toUpperCase()}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[9px] font-mono tracking-widest text-slate-600 bg-slate-950/40 border border-white/5 px-2 py-0.5 rounded">
              +{project.tech.length - 3} MORE
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section
      id="projects"
      className="relative w-full py-20 md:py-32 bg-[#03050c]/30 overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 md:mb-24">
          <div className="text-left">
            <span className="text-xs font-mono tracking-[0.3em] text-primary uppercase block mb-2">
              [ 03. / WORK PIECES ]
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white font-heading">
              Case <span className="text-slate-400">Studies</span>.
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 p-1 bg-slate-900/60 border border-white/5 rounded-full backdrop-blur-sm">
            {['All', 'Development', 'Marketing'].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2 rounded-full text-[10px] font-mono tracking-widest uppercase transition-all duration-300 ${
                  filter === category
                    ? 'bg-primary text-white shadow-[0_2px_10px_rgba(59,130,246,0.3)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Immersive Details Dialog Modal */}
      {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
          <DialogContent className="max-w-3xl glass-card border border-white/10 bg-[#060b18]/95 backdrop-blur-2xl p-6 md:p-8 rounded-[2.5rem]! text-left overflow-y-auto max-h-[90vh]">
            <DialogHeader className="relative pr-8 mb-4">
              <span className="text-[10px] font-mono tracking-[0.25em] text-primary uppercase block mb-1">
                {selectedProject.category} / {selectedProject.tags.join(' & ')}
              </span>
              <DialogTitle className="text-2xl md:text-3xl font-bold text-white font-heading tracking-tight">
                {selectedProject.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 mt-2">
                Detailed study on how we achieved {selectedProject.metric.toLowerCase()}
              </DialogDescription>
            </DialogHeader>

            {/* Content Details */}
            <div className="space-y-6">
              {/* Massive Image header */}
              <div className="relative aspect-[2/1] w-full rounded-2xl overflow-hidden bg-slate-950 border border-white/5">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                
                {/* Metric Overlay badge */}
                <div className="absolute bottom-4 left-4 px-4 py-2 rounded-xl bg-slate-950/90 border border-white/5 text-xs font-mono text-primary flex items-center gap-2">
                  <selectedProject.metricIcon size={14} />
                  <span className="font-bold">{selectedProject.metric}</span>
                </div>
              </div>

              {/* Grid: Description and Tech */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                {/* Left: Bio Description */}
                <div className="md:col-span-8 space-y-4">
                  <h4 className="text-sm font-mono tracking-widest text-slate-500 uppercase font-semibold">OVERVIEW</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    {selectedProject.description}
                  </p>

                  <h4 className="text-sm font-mono tracking-widest text-slate-500 uppercase font-semibold pt-2">KEY ARCHITECTURAL ACHIEVEMENTS</h4>
                  <ul className="space-y-2 text-xs text-slate-400 font-light">
                    {selectedProject.achievements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-primary font-bold mt-0.5">&bull;</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Tech stack details & links */}
                <div className="md:col-span-4 space-y-6">
                  <div className="space-y-3">
                    <h4 className="text-sm font-mono tracking-widest text-slate-500 uppercase font-semibold">TECH ENGINE</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((item) => (
                        <span
                          key={item}
                          className="text-[9px] font-mono tracking-wider text-slate-300 bg-slate-900 border border-white/5 px-2.5 py-1 rounded-lg"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="h-[1px] w-full bg-white/5" />

                  {/* Actions Links */}
                  <div className="flex flex-col gap-2.5 pt-2">
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(59,130,246,0.2)] hover:bg-primary/95"
                    >
                      <span>Live Showcase</span>
                      <ExternalLink size={12} />
                    </a>
                    {selectedProject.github !== '#' && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-900 border border-white/5 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-mono tracking-widest uppercase transition-all duration-300"
                      >
                        <span>GitHub Code</span>
                        <FaGithub size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}

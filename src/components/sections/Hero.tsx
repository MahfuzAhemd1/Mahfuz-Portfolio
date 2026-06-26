'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { ArrowRight, Mail } from 'lucide-react';
import { FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa6';
import { useCursor } from '../shared/providers';
import gsap from 'gsap';

export default function Hero() {
  const { setCursorType } = useCursor();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);

  const roles = [
    'Technical Project Manager',
    'Creative Web Developer',
    'Digital Marketing Strategist'
  ];

  // Typewriter effect logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && displayText === currentFullText) {
      // Pause at full text before deleting
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentFullText.substring(0, displayText.length - 1)
            : currentFullText.substring(0, displayText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  // Image frame mouse-reactive tilt effect (3D parallax effect)
  useEffect(() => {
    const frame = imageFrameRef.current;
    if (!frame) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = frame.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Map coordinate deviations to subtle degrees of 3D rotation
      const rotX = -y / 12;
      const rotY = x / 12;

      gsap.to(frame, {
        rotateX: rotX,
        rotateY: rotY,
        transformPerspective: 800,
        ease: 'power2.out',
        duration: 0.5
      });
    };

    const handleMouseLeave = () => {
      gsap.to(frame, {
        rotateX: 0,
        rotateY: 0,
        ease: 'power3.out',
        duration: 0.8
      });
    };

    frame.addEventListener('mousemove', handleMouseMove);
    frame.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      frame.removeEventListener('mousemove', handleMouseMove);
      frame.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleCtaClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background aurora gradients */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-primary/10 rounded-full filter blur-[100px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side: Text Details */}
        <div className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1">
          <div className="space-y-2">
            <span className="text-xs md:text-sm font-mono tracking-[0.3em] text-primary uppercase block animate-fade-in">
              [ THE GROWTH ENGINEER ]
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-white">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">Mahfuz Ahmed Nirob</span>.
            </h1>
            <div className="h-[40px] md:h-[60px] flex items-center">
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-heading tracking-tight text-primary flex items-center">
                {displayText}
                <span className="w-[2px] h-[30px] md:h-[45px] bg-accent ml-2 animate-pulse" />
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed font-light">
            I build high-converting e-commerce web applications, paid advertising strategies, and growth-optimized digital experiences that scale modern brands. Coding with software engineering precision, marketing with data-driven strategy.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#projects"
              onClick={(e) => handleCtaClick(e, '#projects')}
              className="liquid-btn group flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-primary/95 text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.3)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.5)]"
              onMouseEnter={() => setCursorType('project-view')}
              onMouseLeave={() => setCursorType('default')}
            >
              <span>Explore Work</span>
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleCtaClick(e, '#contact')}
              className="flex items-center justify-center px-6 py-3.5 rounded-full bg-slate-900/60 hover:bg-slate-800/80 border border-white/5 hover:border-white/15 text-white text-xs font-mono tracking-widest uppercase transition-all duration-300"
            >
              <span>Let's Talk</span>
            </a>
          </div>

          {/* Minimal Floating Social Links */}
          <div className="flex items-center gap-6 pt-8 text-slate-500 font-mono text-[10px] tracking-widest">
            <span className="text-slate-600">[ CONNECT ]</span>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com/in/mahfuz-ahmed-nirob"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors duration-300"
              >
                <FaLinkedin size={14} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors duration-300"
              >
                <FaGithub size={14} />
              </a>
              <a
                href="https://wa.me/8801791645999?text=Hi%20Mahfuz,%20I'd%20like%20to%20discuss%20a%20project!"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#25D366] transition-colors duration-300"
              >
                <FaWhatsapp size={14} />
              </a>
              <a
                href="mailto:mahfuzahmednirob1@gmail.com"
                className="hover:text-primary transition-colors duration-300"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive 3D Photo Frame */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <div
            ref={imageFrameRef}
            className="relative w-[280px] h-[340px] sm:w-[320px] sm:h-[400px] rounded-[2rem] p-3 glass-card cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            onMouseEnter={() => setCursorType('project-view')}
            onMouseLeave={() => setCursorType('default')}
          >
            {/* Holographic light reflection overlay */}
            <div className="absolute inset-0 rounded-[1.8rem] bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-10" />

            <div className="relative w-full h-full rounded-[1.8rem] overflow-hidden bg-slate-950">
              <Image
                src="/images/mahfuz-avatar.png"
                alt="Mahfuz Ahmed Nirob"
                fill
                priority
                sizes="(max-width: 768px) 280px, 320px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Float badges */}
            <div className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/5 flex items-center gap-2 shadow-lg">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-mono tracking-wider text-slate-300">AVAILABLE FOR PROJECT</span>
            </div>
            
            <div className="absolute -top-4 -right-4 px-4 py-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/5 shadow-lg flex flex-col items-center">
              <span className="text-[14px] font-bold text-primary font-heading">3+ Yrs</span>
              <span className="text-[7px] font-mono text-slate-400 tracking-wider">EXPERIENCE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator at the bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 pointer-events-none animate-bounce">
        <span className="text-[8px] font-mono tracking-widest text-slate-500">SCROLL DOWN</span>
        <div className="w-[12px] h-[20px] rounded-full border border-slate-500 flex justify-center p-0.5">
          <div className="w-[2px] h-[4px] bg-slate-400 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  );
}

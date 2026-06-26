'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/shared/Navbar';
import CommandPalette from '@/components/shared/CommandPalette';
import EasterEgg from '@/components/shared/EasterEgg';
import { useCursor } from '@/components/shared/providers';
import { FaWhatsapp } from 'react-icons/fa6';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import BrandMarquee from '@/components/sections/BrandMarquee';
import Metrics from '@/components/sections/Metrics';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Services from '@/components/sections/Services';
import Testimonials from '@/components/sections/Testimonials';
import BlogPreview from '@/components/sections/BlogPreview';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/shared/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Dynamic import for Three.js component to prevent Server-Side Rendering (SSR) issues
const ParticlesBackground = dynamic(
  () => import('@/components/3d/ParticlesBackground'),
  { ssr: false }
);

export default function Home() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const toggleCommandPalette = () => {
    setIsCommandOpen((prev) => !prev);
  };

  const toggleTerminal = () => {
    setIsTerminalOpen((prev) => !prev);
  };

  // Immersive GSAP ScrollTrigger Parallax Animations
  useEffect(() => {
    // Only run in client browser environment
    if (typeof window === 'undefined') return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Image Frame Parallax (moves slower than scroll to create depth)
    const heroImage = document.querySelector('#home .glass-card');
    if (heroImage) {
      gsap.to(heroImage, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }

    // 2. Section Headers Progressive Fade & Slide Reveal
    const headers = document.querySelectorAll('section h2');
    headers.forEach((header) => {
      gsap.fromTo(header,
        { y: 35, opacity: 0.75 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: header,
            start: 'top 95%',
            end: 'top 70%',
            scrub: true,
          }
        }
      );
    });

    // 3. Projects Showcase Staggered Parallax Entrance
    const projectCards = document.querySelectorAll('#projects .glass-card');
    projectCards.forEach((card, idx) => {
      const offset = (idx % 2 === 0 ? 30 : -30); // alternate directions
      gsap.fromTo(card,
        { y: offset },
        {
          y: 0,
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'top 80%',
            scrub: true,
          }
        }
      );
    });

    // 4. General Parallax Elements Helper (.parallax-scrub)
    const parallaxEl = document.querySelectorAll('.parallax-scrub');
    parallaxEl.forEach((el) => {
      gsap.to(el, {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    });

    // Cleanup ScrollTrigger instances on component unmount
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      {/* Dynamic 3D particle backdrop */}
      <ParticlesBackground />

      {/* Shared Shell Layer */}
      <Navbar />
      
      {/* Keyboard-accessible command search */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onOpenEasterEgg={() => {
          setIsCommandOpen(false);
          setIsTerminalOpen(true);
        }}
      />

      {/* Hidden developer UNIX shell easter egg */}
      <EasterEgg
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

      {/* Portfolio Structural Sections */}
      <Hero />
      <BrandMarquee />
      <About />
      <Metrics />
      <Skills />
      <Projects />
      <Services />
      <Testimonials />
      <BlogPreview />
      <Contact />
      <Footer />
    </>
  );
}

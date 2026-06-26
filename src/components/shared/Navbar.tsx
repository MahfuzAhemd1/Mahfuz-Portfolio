'use client';

import { useEffect, useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useCursor } from './providers';

// Define navigation items mapped to section HTML IDs
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const { setCursorType } = useCursor();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [supportsScrollTimeline, setSupportsScrollTimeline] = useState(true);
  const [fallbackProgress, setFallbackProgress] = useState(0);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasScrollTimeline = typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()');
    setSupportsScrollTimeline(hasScrollTimeline);

    const handleScroll = () => {
      // Toggle navbar sticky styling when scrolled
      setIsScrolled(window.scrollY > 50);

      // JS Fallback for scroll progress bar (e.g. Firefox support)
      if (typeof window !== 'undefined' && !hasScrollTimeline) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = window.scrollY;
        if (scrollable > 0) {
          const pct = scrolled / scrollable;
          setFallbackProgress(pct);
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${pct})`;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately to set initial states

    // IntersectionObserver to highlight active navigation section
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // trigger when section occupies main viewport area
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      // Scroll smoothly to target using Lenis (if available on window)
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[99] transition-all duration-500 py-4 ${
        isScrolled 
          ? 'bg-[#050816]/75 backdrop-blur-md border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="text-lg font-bold font-heading tracking-widest text-white relative group"
          onMouseEnter={() => setCursorType('project-view')}
          onMouseLeave={() => setCursorType('default')}
        >
          MAHFUZ<span className="text-primary">.</span>
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
        </a>

        {/* Desktop Navigation links */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8 text-xs uppercase tracking-widest font-mono font-medium text-slate-400">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`transition-colors duration-300 hover:text-white relative py-1 ${
                      isActive ? 'text-primary' : ''
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-primary rounded-full" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>


        </nav>

        {/* Mobile Navigation controls */}
        <div className="flex md:hidden items-center gap-4">
          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white transition-colors duration-300"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 top-[65px] w-full h-[calc(100vh-65px)] bg-[#050816]/95 backdrop-blur-lg z-[98] transition-all duration-500 md:hidden flex flex-col justify-center items-center ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center gap-8 py-8">
          <ul className="flex flex-col items-center gap-8 text-lg uppercase tracking-[0.2em] font-mono font-medium text-slate-400">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li 
                  key={link.name}
                  style={{ 
                    transitionDelay: `${idx * 75}ms`,
                    transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isMobileMenuOpen ? 1 : 0
                  }}
                  className="transition-all duration-500"
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`transition-colors duration-300 hover:text-white ${
                      isActive ? 'text-primary font-bold' : ''
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Pure CSS/JS Scroll Progress Indicator */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary via-accent to-primary origin-left scale-x-0 scroll-progress-indicator"
        style={{
          transform: !supportsScrollTimeline 
            ? `scaleX(${fallbackProgress})` 
            : undefined
        }}
      />
    </header>
  );
}

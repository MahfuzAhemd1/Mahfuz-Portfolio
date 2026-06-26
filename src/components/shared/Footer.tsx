'use client';

import { ArrowUp, Mail, MessageSquare } from 'lucide-react';
import { FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa6';
import { useCursor } from './providers';

export default function Footer() {
  const { setCursorType } = useCursor();

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo('#home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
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
    <footer className="relative bg-[#02040a] border-t border-white/5 py-12 md:py-20 overflow-hidden">
      {/* Aurora light accent behind footer */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & Narrative */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xl font-bold font-heading tracking-widest text-white">
              MAHFUZ<span className="text-primary">.</span>
            </h3>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              High-converting, growth-driven web experiences that combine solid software engineering with performance marketing to scale modern digital brands.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://linkedin.com/in/mahfuz-ahmed-nirob"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-primary hover:border-primary/40 transition-all duration-300"
                onMouseEnter={() => setCursorType('project-view')}
                onMouseLeave={() => setCursorType('default')}
              >
                <FaLinkedin size={16} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-primary hover:border-primary/40 transition-all duration-300"
                onMouseEnter={() => setCursorType('project-view')}
                onMouseLeave={() => setCursorType('default')}
              >
                <FaGithub size={16} />
              </a>
              <a
                href="https://wa.me/8801791645999?text=Hi%20Mahfuz,%20I'd%20like%20to%20discuss%20a%20project!"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-[#25D366] hover:border-[#25D366]/40 transition-all duration-300"
                onMouseEnter={() => setCursorType('project-view')}
                onMouseLeave={() => setCursorType('default')}
              >
                <FaWhatsapp size={16} />
              </a>
              <a
                href="mailto:mahfuzahmednirob1@gmail.com"
                className="p-2.5 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-primary hover:border-primary/40 transition-all duration-300"
                onMouseEnter={() => setCursorType('project-view')}
                onMouseLeave={() => setCursorType('default')}
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono tracking-widest text-slate-500 uppercase font-semibold">NAVIGATION</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-mono">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleLinkClick(e, '#home')}
                  className="hover:text-white transition-colors duration-300"
                >
                  [ HOME ]
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => handleLinkClick(e, '#about')}
                  className="hover:text-white transition-colors duration-300"
                >
                  [ ABOUT STORY ]
                </a>
              </li>
              <li>
                <a 
                  href="#skills" 
                  onClick={(e) => handleLinkClick(e, '#skills')}
                  className="hover:text-white transition-colors duration-300"
                >
                  [ SKILLS GRID ]
                </a>
              </li>
              <li>
                <a 
                  href="#projects" 
                  onClick={(e) => handleLinkClick(e, '#projects')}
                  className="hover:text-white transition-colors duration-300"
                >
                  [ WORK SHOWCASE ]
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono tracking-widest text-slate-500 uppercase font-semibold">INQUIRIES</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-mono">
              <li className="flex items-center gap-2">
                <Mail size={12} className="text-primary" />
                <a href="mailto:mahfuzahmednirob1@gmail.com" className="hover:text-white transition-colors duration-300">
                  mahfuzahmednirob1@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare size={12} className="text-primary" />
                <a href="https://linkedin.com/in/mahfuz-ahmed-nirob" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
                  linkedin/in/mahfuz-ahmed-nirob
                </a>
              </li>
              <li className="text-slate-500">
                DHAKA, BANGLADESH
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-white/5 mb-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-mono tracking-wider text-slate-600 text-center md:text-left">
            DESIGNED & ENGAGED &copy;2026 MAHFUZ AHMED NIROB. ALL RIGHTS RESERVED.
          </p>

          {/* Scroll to Top Button */}
          <a
            href="#home"
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-white/5 hover:border-primary/40 hover:bg-slate-800 text-xs font-mono tracking-wider text-slate-400 hover:text-white transition-all duration-500 group shadow-[0_0_15px_rgba(0,0,0,0.4)]"
            onMouseEnter={() => setCursorType('project-view')}
            onMouseLeave={() => setCursorType('default')}
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} className="transition-transform duration-500 group-hover:-translate-y-1 text-primary" />
          </a>
        </div>
      </div>
    </footer>
  );
}

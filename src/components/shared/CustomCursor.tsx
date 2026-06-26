'use client';

import { useEffect, useRef, useState } from 'react';
import { useCursor } from './providers';

export default function CustomCursor() {
  const { cursorType } = useCursor();
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const isHovered = useRef(false);
  const isHidden = useRef(true);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    // Only run on desktop/devices with mouse pointers
    if (typeof window === 'undefined') return;
    
    // Check if device is touch-based
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      if (cursorDotRef.current) cursorDotRef.current.style.display = 'none';
      if (cursorRingRef.current) cursorRingRef.current.style.display = 'none';
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      if (isHidden.current) {
        isHidden.current = false;
        if (cursorDotRef.current) cursorDotRef.current.style.opacity = '1';
        if (cursorRingRef.current) cursorRingRef.current.style.opacity = '1';
      }
    };

    const onMouseLeave = () => {
      isHidden.current = true;
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = '0';
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = '0';
    };

    const onMouseEnter = () => {
      isHidden.current = false;
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = '1';
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = '1';
    };

    // Detect hovers on interactive elements globally
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.interactive-hover') ||
        target.classList.contains('clickable');
        
      const viewText = target.closest('[data-cursor-text]') as HTMLElement;

      if (isInteractive) {
        isHovered.current = true;
        if (viewText) {
          setCursorText(viewText.getAttribute('data-cursor-text') || '');
        } else {
          setCursorText('');
        }
      } else {
        isHovered.current = false;
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    // Smooth animation loop using spring interpolation
    let rafId: number;
    const render = () => {
      const dot = cursorDotRef.current;
      const ring = cursorRingRef.current;

      if (dot && ring && !isHidden.current) {
        // Dot moves instantly
        dot.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) translate3d(-50%, -50%, 0)`;

        // Ring follows with easing lag (spring physics)
        const ease = 0.15; // lower value = more lag/inertia
        ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
        ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;
        
        // Scale and styling updates based on hover state or cursorType
        let scale = 1;
        let border = '1.5px solid rgba(59, 130, 246, 0.4)';
        let bg = 'rgba(59, 130, 246, 0.0)';
        
        if (isHovered.current) {
          scale = cursorText ? 2.5 : 1.6;
          border = '1px solid rgba(59, 130, 246, 0.8)';
          bg = cursorText ? 'rgba(59, 130, 246, 0.9)' : 'rgba(59, 130, 246, 0.08)';
        }

        if (cursorType === 'project-view') {
          scale = 2.5;
          border = '1px solid rgba(56, 189, 248, 0.8)';
          bg = 'rgba(56, 189, 248, 0.9)';
        }

        ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate3d(-50%, -50%, 0) scale(${scale})`;
        ring.style.border = border;
        ring.style.backgroundColor = bg;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, [cursorType, cursorText]);

  return (
    <>
      {/* Inner precise dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[1001] opacity-0 transition-opacity duration-300 shadow-[0_0_8px_rgba(59,130,246,0.8)]"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      {/* Outer spring follower ring */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[1000] opacity-0 transition-all duration-150 ease-out flex items-center justify-center text-[8px] font-bold text-white tracking-wider"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        {cursorText && (
          <span className="animate-fade-in text-center uppercase pointer-events-none select-none">
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
}

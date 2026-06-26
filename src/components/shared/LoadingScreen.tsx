'use client';

import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING EXPERIENCE...');
  const [isVisible, setIsVisible] = useState(true);
  const screenRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const statuses = [
    'INITIALIZING SYSTEM DEFAULTS...',
    'COMPILING LUXURY DESIGN TOKENS...',
    'ORCHESTRATING HIGH-CONVERTING FUNNELS...',
    'LOADING 3D PARTICLE ENVIRONMENT...',
    'READY FOR LAUNCH...'
  ];

  useEffect(() => {
    // Increment progress counter
    const duration = 2500; // 2.5 seconds total loading time
    const intervalTime = 25;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(nextProgress);

      // Update status text dynamically based on percentage
      if (nextProgress < 25) {
        setStatusText(statuses[0]);
      } else if (nextProgress < 50) {
        setStatusText(statuses[1]);
      } else if (nextProgress < 75) {
        setStatusText(statuses[2]);
      } else if (nextProgress < 95) {
        setStatusText(statuses[3]);
      } else {
        setStatusText(statuses[4]);
      }

      if (nextProgress === 100) {
        clearInterval(timer);
        triggerExitAnimation();
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const triggerExitAnimation = () => {
    const screen = screenRef.current;
    const counter = counterRef.current;
    const bar = barRef.current;

    if (!screen) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setIsVisible(false);
        // Enable scrolling on the body once loader finishes
        document.body.style.overflow = 'unset';
      }
    });

    // Prevent scrolling while loading
    document.body.style.overflow = 'hidden';

    tl.to([counter, bar], {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: 'power3.inOut'
    })
    .to(screen, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', // curtain slide up wipe
      duration: 1.2,
      ease: 'power4.inOut'
    }, '-=0.2')
    .fromTo('main', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out' },
      '-=0.8'
    );
  };

  if (!isVisible) return null;

  return (
    <div
      ref={screenRef}
      className="fixed inset-0 w-full h-full bg-[#050816] z-[9999] flex flex-col justify-between p-12 md:p-20 pointer-events-auto"
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
    >
      {/* Top Header details */}
      <div className="flex justify-between items-start text-xs font-mono tracking-widest text-slate-500 uppercase">
        <div>MAHFUZ AHMED NIROB</div>
        <div className="text-right">
          PORTFOLIO &copy;2026<br />
          GROWTH & DEVELOPMENT
        </div>
      </div>

      {/* Main Counter & Center Progress */}
      <div className="my-auto flex flex-col items-start max-w-2xl">
        <span className="text-[10px] font-mono tracking-[0.25em] text-primary mb-4 uppercase animate-pulse">
          {statusText}
        </span>
        
        {/* Massive numeric percentage */}
        <div 
          ref={counterRef}
          className="text-8xl md:text-[12rem] font-bold font-heading tracking-tighter text-white select-none flex items-baseline leading-none"
        >
          {progress.toString().padStart(3, '0')}
          <span className="text-primary text-3xl md:text-5xl ml-2">%</span>
        </div>

        {/* Custom luxury thin progress bar */}
        <div className="w-full h-[1px] bg-slate-800/60 mt-8 relative rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-accent transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Footer credits */}
      <div className="flex justify-between items-end text-[9px] font-mono tracking-[0.2em] text-slate-600 uppercase mt-auto">
        <div>[ STAND BY FOR LAUNCH ]</div>
        <div>[ DESIGNED TO CONVERT ]</div>
      </div>
    </div>
  );
}

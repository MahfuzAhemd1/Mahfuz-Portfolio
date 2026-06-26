'use client';

import { useEffect, useState, useRef } from 'react';
import { useCursor } from '../shared/providers';

interface MetricItemProps {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

function MetricCard({ value, suffix, label, sublabel }: MetricItemProps) {
  const { setCursorType } = useCursor();
  const [count, setCount] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCount();
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  const animateCount = () => {
    let start = 0;
    const end = value;
    const duration = 2000; // 2 seconds count duration
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad formula for smooth decelerating count-up
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.round(easeProgress * end);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  };

  return (
    <div
      ref={cardRef}
      className="p-8 rounded-2xl glass-card text-center flex flex-col justify-center items-center group cursor-pointer hover:scale-[1.03] transition-all duration-300"
      onMouseEnter={() => setCursorType('project-view')}
      onMouseLeave={() => setCursorType('default')}
    >
      <div className="text-5xl md:text-6xl font-bold font-heading text-white tracking-tighter mb-2 select-none">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-primary">
          {count}
        </span>
        <span className="text-primary">{suffix}</span>
      </div>
      <div className="h-[1px] w-12 bg-slate-800 my-3 group-hover:w-20 group-hover:bg-primary transition-all duration-500" />
      <span className="text-xs font-mono tracking-widest text-slate-400 uppercase font-semibold">
        {label}
      </span>
      <span className="text-[9px] font-mono tracking-wider text-slate-600 uppercase mt-1">
        {sublabel}
      </span>
    </div>
  );
}

export default function Metrics() {
  const metricsData = [
    { value: 50, suffix: '+', label: 'Projects Completed', sublabel: 'ENGINEERED & AUDITED' },
    { value: 20, suffix: '+', label: 'Happy Clients', sublabel: 'GLOBAL BRANDS & PARTNERS' },
    { value: 98, suffix: '%', label: 'Client Satisfaction', sublabel: 'RETENTION & FEEDBACK RATE' },
    { value: 3, suffix: '+', label: 'Years Experience', sublabel: 'GROWTH & DEVELOPMENT' }
  ];

  return (
    <section className="relative w-full py-16 bg-[#03050c]/20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {metricsData.map((metric, idx) => (
            <MetricCard
              key={idx}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
              sublabel={metric.sublabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

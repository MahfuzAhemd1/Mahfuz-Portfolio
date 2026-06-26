'use client';

import Link from 'next/link';
import { MoveLeft, HelpCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="relative min-h-screen w-full bg-[#050816] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      {/* Background aurora glow blobs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/10 rounded-full filter blur-[100px] pointer-events-none" />
      
      {/* Subtle grid background */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 space-y-6 max-w-md">
        {/* Glowing floating icon */}
        <div className="mx-auto w-16 h-16 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-primary mb-4 animate-bounce">
          <HelpCircle size={28} />
        </div>

        {/* Massive numeric */}
        <h1 className="text-8xl md:text-9xl font-bold font-heading tracking-tighter text-white leading-none select-none">
          4<span className="text-primary">0</span>4
        </h1>

        {/* Details subtext */}
        <div className="space-y-2">
          <h2 className="text-lg md:text-xl font-bold text-slate-200 uppercase tracking-wider font-mono">
            [ COORDINATES DEVIATED ]
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
            You have drifted outside of our secure portfolio framework. The sector you are attempting to reach does not exist.
          </p>
        </div>

        {/* Back button */}
        <div className="pt-6">
          <Link
            href="/"
            className="liquid-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-primary/95 text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.35)]"
          >
            <MoveLeft size={14} />
            <span>Return to Home Sector</span>
          </Link>
        </div>
      </div>

      {/* Footer watermark */}
      <div className="absolute bottom-8 left-0 w-full text-[8px] font-mono tracking-[0.25em] text-slate-700 uppercase pointer-events-none">
        [ SYSTEM OVERRIDE // SECURE PORTFOLIO TERMINAL ]
      </div>
    </main>
  );
}

'use client';

import { useState, useEffect, useRef } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import confetti from 'canvas-confetti';
import gsap from 'gsap';

interface EasterEggProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EasterEgg({ isOpen, onClose }: EasterEggProps) {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<string[]>([
    'SYSTEM DEFAULTS INITIALIZED.',
    'SECURE PORTFOLIO SHELL v1.0.4 - SIGNED BY MAHFUZ AHMED NIROB.',
    'TYPE "help" TO SEE LIST OF AVAILABLE SYSTEM DIRECTIVES.',
    ''
  ]);
  const consoleEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut listener to open terminal (Cmd+E or Ctrl+E)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'e' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus input automatically when drawer opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Auto scroll terminal history
  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const parseCommand = (input: string) => {
    const trimmed = input.trim().toLowerCase();
    const newHistory = [...history, `mahfuz@portfolio:~$ ${input}`];

    if (!trimmed) {
      setHistory(newHistory);
      return;
    }

    let response: string[] = [];

    switch (trimmed) {
      case 'help':
        response = [
          'AVAILABLE PROTOCOLS:',
          '  about       - Reveal secret biographical transmission',
          '  skills      - Dump technical & marketing competencies in ASCII style',
          '  gravity     - Execute quantum gravitational instability shake',
          '  matrix      - Trigger retro green data stream sequence',
          '  confetti    - Launch festive molecular celebration',
          '  coordinates - Display phone, email, and location logs',
          '  clear       - Wipe terminal logs from display buffer',
          '  exit        - Close the secure portfolio terminal shell'
        ];
        break;
      case 'about':
        response = [
          'TRANSMISSION RECEIVED:',
          '  "I am Mahfuz. I build things with code, manage pipelines, and scale assets.',
          '   E-commerce is a science. High performance code + targeted marketing = success.',
          '   Currently Technical Project Manager at NextBrand IT while wrapping up my CSE degree at North South."',
          '  STATUS: ONLINE'
        ];
        break;
      case 'skills':
        response = [
          'COMPETENCY MATRIX:',
          '  [WEB ENGINE]   Next.js // TypeScript // Node.js // Tailwind CSS // MongoDB',
          '  [MARKET ADS]   Meta Ads (3.2x ROAS) // Google Ads // CRO // Analytics',
          '  [CREATIVE UX]  Figma (UI/UX) // Photoshop // Illustrator // Premiere Pro'
        ];
        break;
      case 'gravity':
        response = ['SHAKING QUANTUM GRAVITATIONAL FIELD...'];
        // Trigger a fun page shake using GSAP!
        gsap.fromTo('main', 
          { x: -10 }, 
          { x: 0, duration: 0.1, repeat: 9, yoyo: true, ease: 'sine.inOut' }
        );
        break;
      case 'matrix':
        response = [
          'INITIALIZING GREEN DIGITAL RAIN...',
          '  01001101 01000001 01001000 01000110 01010101 01011010',
          '  3.2X ROAS // NEXT.JS // GROWTH ARCHITECT // NORTH SOUTH',
          '  SYSTEM OK'
        ];
        break;
      case 'confetti':
        response = ['CELEBRATORY PARTICLE SYSTEM TRIGGERED.'];
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#10b981', '#3b82f6', '#f59e0b', '#ec4899']
        });
        break;
      case 'coordinates':
        response = [
          'COORDINATES DUMP:',
          '  EMAIL:    mahfuzahmednirob1@gmail.com',
          '  PHONE:    +880 1791 645999',
          '  LOCATION: Nilkunjo-2, Khilkhet, Dhaka, Bangladesh'
        ];
        break;
      case 'clear':
        setHistory([]);
        setCommand('');
        return;
      case 'exit':
        onClose();
        setCommand('');
        return;
      default:
        response = [
          `ERR: DIRECTIVE "${input}" NOT RECOGNIZED.`,
          'TYPE "help" TO SEE LIST OF VALID SYSTEM DIRECTIVES.'
        ];
    }

    setHistory([...newHistory, ...response, '']);
    setCommand('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    parseCommand(command);
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      {/* Drawer content slides from bottom */}
      <SheetContent 
        side="bottom" 
        className="h-[75vh] md:h-[50vh] bg-black/95 border-t border-emerald-500/20 p-0 text-emerald-400 font-mono flex flex-col justify-between select-text"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Secure Shell Terminal</SheetTitle>
          <SheetDescription>Run commands to explore secret features</SheetDescription>
        </SheetHeader>

        {/* Console logs output */}
        <div className="flex-1 overflow-y-auto p-6 space-y-2 text-left text-xs md:text-sm scrollbar-thin scrollbar-thumb-slate-800">
          {history.map((line, idx) => (
            <div key={idx} className="leading-relaxed whitespace-pre-wrap">
              {line}
            </div>
          ))}
          <div ref={consoleEndRef} />
        </div>

        {/* Input Form Bar */}
        <form 
          onSubmit={handleFormSubmit}
          className="flex items-center gap-2 p-4 border-t border-emerald-500/10 bg-slate-950 text-xs md:text-sm text-left"
        >
          <span className="text-emerald-500 font-bold shrink-0 select-none">mahfuz@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            className="flex-1 bg-transparent text-emerald-400 outline-none border-none caret-emerald-400 font-mono"
            placeholder="Type a command (e.g., 'help', 'about', 'exit')..."
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </form>
      </SheetContent>
    </Sheet>
  );
}

'use client';

import { useEffect } from 'react';
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from '@/components/ui/command';
import { 
  Home, 
  User, 
  Cpu, 
  Briefcase, 
  Layers, 
  Mail, 
  Terminal, 
  FileText, 
  Phone
} from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa6';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEasterEgg: () => void;
}

export default function CommandPalette({ isOpen, onClose, onOpenEasterEgg }: CommandPaletteProps) {
  // Global keydown listener for toggle shortcut (Cmd+K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle, this is handled via calling parent toggle
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const runCommand = (action: () => void) => {
    action();
    onClose();
  };

  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleDownloadResume = () => {
    // Open a print or resume document, or trigger download
    window.open('https://sites.google.com/view/mahfuz-ahmed-nirob', '_blank');
  };

  return (
    <CommandDialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList className="glass-card border-none max-h-[350px] p-2 bg-[#0a0f1d]/90 backdrop-blur-xl">
        <CommandEmpty>No results found.</CommandEmpty>
        
        {/* Navigation Group */}
        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runCommand(() => scrollToSection('#home'))}>
            <Home className="mr-2 h-4 w-4 text-primary" />
            <span>Go to Home</span>
            <CommandShortcut>⌘1</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => scrollToSection('#about'))}>
            <User className="mr-2 h-4 w-4 text-primary" />
            <span>Go to About Story</span>
            <CommandShortcut>⌘2</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => scrollToSection('#skills'))}>
            <Cpu className="mr-2 h-4 w-4 text-primary" />
            <span>Go to Skills</span>
            <CommandShortcut>⌘3</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => scrollToSection('#projects'))}>
            <Briefcase className="mr-2 h-4 w-4 text-primary" />
            <span>Go to Projects Showcase</span>
            <CommandShortcut>⌘4</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => scrollToSection('#services'))}>
            <Layers className="mr-2 h-4 w-4 text-primary" />
            <span>Go to Services</span>
            <CommandShortcut>⌘5</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => scrollToSection('#contact'))}>
            <Mail className="mr-2 h-4 w-4 text-primary" />
            <span>Go to Contact</span>
            <CommandShortcut>⌘6</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="bg-white/5" />

        {/* Action Group */}
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => runCommand(handleDownloadResume)}>
            <FileText className="mr-2 h-4 w-4 text-accent" />
            <span>Download Resume / CV</span>
            <CommandShortcut>⌘D</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(onOpenEasterEgg)}>
            <Terminal className="mr-2 h-4 w-4 text-accent animate-pulse" />
            <span className="text-accent font-semibold">Unlock Secret Terminal</span>
            <CommandShortcut>⌘E</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="bg-white/5" />

        {/* Social Links Group */}
        <CommandGroup heading="Connect">
          <CommandItem onSelect={() => runCommand(() => window.open('https://linkedin.com/in/mahfuz-ahmed-nirob', '_blank'))}>
            <FaLinkedin className="mr-2 h-4 w-4 text-slate-400" />
            <span>LinkedIn Profile</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => window.open('https://github.com', '_blank'))}>
            <FaGithub className="mr-2 h-4 w-4 text-slate-400" />
            <span>GitHub Profile</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => window.open('mailto:mahfuzahmednirob1@gmail.com'))}>
            <Mail className="mr-2 h-4 w-4 text-slate-400" />
            <span>Send Email</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => window.open('tel:+8801791645999'))}>
            <Phone className="mr-2 h-4 w-4 text-slate-400" />
            <span>Call Mobile</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
